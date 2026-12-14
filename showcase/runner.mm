// Fixed slots, one real input row per active agent. The same row gets
// logits, n-gram indices and all forty routes, even as peers finish.
#include <iostream>
#include <unistd.h>
#include <mach/mach.h>
#include <thread>
#include "atlas.h"

// Sample outside the inference loop. Process footprint includes Metal
// allocations charged to this task, so these counters must not be summed.
static void sampleMemory(int fd, id<MTLDevice> device) {
  const auto host = mach_host_self();
  const uint64_t total = NSProcessInfo.processInfo.physicalMemory;
  vm_size_t page = 0;
  if (host_page_size(host, &page) != KERN_SUCCESS) return;
  for (;;) {
    task_vm_info_data_t task{};
    vm_statistics64_data_t vm{};
    mach_msg_type_number_t nt = TASK_VM_INFO_COUNT, nh = HOST_VM_INFO64_COUNT;
    if (task_info(mach_task_self(), TASK_VM_INFO, (task_info_t)&task, &nt) == KERN_SUCCESS &&
        host_statistics64(host, HOST_VM_INFO64, (host_info64_t)&vm, &nh) == KERN_SUCCESS) {
      // Estimate non-cache memory from anonymous, wired and compressed pages.
      uint64_t pages = uint64_t(vm.internal_page_count) + vm.wire_count + vm.compressor_page_count;
      uint64_t sample[] = {total, (pages - vm.purgeable_count) * page,
                           task.phys_footprint, uint64_t(device.currentAllocatedSize)};
      if (write(fd, sample, sizeof sample) != sizeof sample) return;
    }
    sleep(1);
  }
}

int main(int argc, char** argv) {
  FILE* stream = fdopen(dup(STDOUT_FILENO), "wb");
  dup2(STDERR_FILENO, STDOUT_FILENO);
  knob::init(argc, argv, "decode_test");
  @autoreleasepool {
    Gpu gpu("build/core.metallib");
    Checkpoint ck(argv[1]);
    constexpr int slots = 4, length = 4096, pages = (length + KV_BLOCK - 1) / KV_BLOCK;
    Qwen35 m(gpu, ck, slots, slots, slots, slots * pages, pages);
    if (m.cfg.hidden != 2048 || m.cfg.layers != 40 || m.cfg.topk != 8 || m.cfg.experts != 256 ||
        m.ngram.heads != 16 || !m.atlas_ids.buf || m.ane_rows(1)) return 2;
    std::vector<int> blocks[slots];
    for (int i = 0; i < slots; i++)
      for (int j = 0; j < pages; j++) blocks[i].push_back(i * pages + j);
    if (const char* fd = getenv("ATLAS_MEMORY_FD"))
      std::thread(sampleMemory, atoi(fd), gpu.dev).detach();
    fprintf(stream, "ready\n");
    fflush(stream);
    int count, limit;
    while (std::cin >> count >> limit) {
      if (count < 1 || count > slots || limit < 1) return 3;
      std::vector<int> ids[slots];
      int prompt[slots];
      for (int i = 0; i < count; i++) {
        if (!(std::cin >> prompt[i]) || prompt[i] < 1 || prompt[i] > length - limit) return 4;
        ids[i].resize(prompt[i]);
        for (int& id : ids[i]) if (!(std::cin >> id) || id < 0 || id >= m.cfg.vocab) return 5;
        m.reset_slot(i);
      }
      for (int pos = 0;; pos++) @autoreleasepool {
        std::vector<core::SeqStep> rows;
        for (int i = 0; i < count; i++)
          if (pos < ids[i].size()) rows.push_back({i, &blocks[i], pos, ids[i].data() + pos, 1});
        if (rows.empty()) break;
        auto cb = [gpu.queue commandBuffer];
        m.encode_step(cb, m.set_batch(core::StepHost::of(rows)), rows.size());
        [cb commit];
        [cb waitUntilCompleted];
        if (cb.error) { fprintf(stderr, "%s\n", cb.error.localizedDescription.UTF8String); return 6; }
        for (int r = 0; r < rows.size(); r++) {
          int i = rows[r].slot, next = -1, done = 0;
          if (pos + 1 >= prompt[i]) {
            const auto* p = m.io.logits.ptr<uint16_t>() + size_t(r) * m.cfg.vocab;
            float best = -INFINITY;
            for (int v = 0; v < m.cfg.vocab; v++) {
              uint32_t bits = uint32_t(p[v]) << 16;
              float score;
              memcpy(&score, &bits, 4);
              if (score > best) { best = score; next = v; }
            }
            if (next < 0) return 7;
            done = next == 248044 || next == 248046 || pos + 2 - prompt[i] >= limit;
            if (!done) ids[i].push_back(next);
          }
          int meta[] = {i, pos, ids[i][pos], next, done};
          fwrite(meta, 4, 5, stream);
          for (int h = 0; h < 16; h++) {
            int local = m.ple_ids_buf.ptr<int>()[16*r+h] - m.ngram.offset[h];
            fwrite(&local, 4, 1, stream);
          }
          for (int l = 0; l < 40; l++) {
            int row = l * m.max_tokens + r;
            fwrite(m.atlas_ids.ptr<int>() + row*8, 4, 8, stream);
            fwrite(m.atlas_weights.ptr<float>() + row*8, 4, 8, stream);
            fwrite(m.atlas_shared.ptr<float>() + row, 4, 1, stream);
          }
          for (int stage = 0; stage < 42; stage++) {
            size_t row = stage * m.max_tokens + r;
            fwrite(m.atlas_vectors.ptr<uint16_t>() + row * 2048, 2, 2048, stream);
          }
        }
        fflush(stream);
      }
    }
  }
}
