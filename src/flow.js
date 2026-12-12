import { icon } from './icons.js'
import { shapes, two, num, N, sparse, clean, esc, pct } from './model.js'
import { layerChooser } from './layers.js'

// Each row is a parallel set of learned tensors. Text between rows describes
// operations and shortcuts, including branches that have no learned weights.
const mixer = prefix => [
  [[prefix + '.hc_norm', 'Stream scales']],
  'RMS-normalize each stream. Join 4 × 2,048 coordinates.',
  [[prefix + '.input_mix_weight_down', 'Compress']],
  prefix === 'hyper_connection_mixer'
    ? 'Divide by 4. Apply SiLU to all 256 values.'
    : 'Divide by 4. Apply SiLU to the first 256 values. Save the last four as update factors after 2 × sigmoid.',
  [[prefix + '.input_mix_weight_up', 'Expand']],
  'Multiply the normalized streams by 8,192 sigmoid gates. Average across streams to get 2,048 values.',
]
const expert = (prefix, name) => [
  [
    [prefix + '.gate_proj', name + ' gate'],
    [prefix + '.up_proj', name + ' up'],
  ],
  'Multiply SiLU(gate) by up, one coordinate at a time.',
  [[prefix + '.down_proj', name + ' down']],
]

export function flowSections(layer, pass) {
  const info = pass.layers[layer - 1]
  const sections = []
  const add = (title, color, parts, link) => sections.push({ title, color, parts, link })
  if (layer === 1)
    add(
      'Look up the input',
      'teal',
      [[['embed_tokens', 'Embedding table']], `Copy row ${num(pass.id)} into four 2,048-value streams.`],
      ['embedVector', 'Embedding'],
    )
  if (layer === 2)
    add(
      'Add local context',
      'teal',
      [
        'The last two and three IDs choose 16 rows by hashing.',
        Array.from({ length: 16 }, (_, i) => [
          'ple.ple_embedding.ngram_embedding.' + i,
          (i < 8 ? 'Bigram ' : 'Trigram ') + two((i % 8) + 1),
        ]),
        'Join 16 rows of 128 numbers into one vector.',
        [
          ['ple.key_proj', 'Four keys'],
          ['ple.value_proj', 'Shared value'],
        ],
        [
          ['ple.norm_key', 'Key scales'],
          ['ple.norm_query', 'Stream scales'],
        ],
        'Compare each normalized stream to its key. The score gates the shared value.',
        [['ple.norm_conv', 'Gated value scales']],
        [['ple.conv1d', 'Dilated convolution']],
        'Add the gated value and the SiLU-filtered result to each stream.',
      ],
      ['ple', 'Lookup rows'],
    )
  add('Mix four streams for attention', 'teal', mixer('attn_hyper_connection'), ['residual', 'Streams'])
  if (sparse(layer)) {
    add(
      'Read from earlier tokens',
      'sky',
      [
        [
          ['self_attn.q_proj', 'Queries + gates'],
          ['self_attn.k_proj', 'Keys'],
          ['self_attn.v_proj', 'Values'],
        ],
        [
          ['self_attn.q_norm', 'Query scales'],
          ['self_attn.k_norm', 'Key scales'],
        ],
        'Rotate 64 coordinates by position. Cache two keys and two values per token. Each set serves eight queries.',
        'On long inputs only, a parallel indexer selects blocks of keys. This recording keeps every position.',
        [['self_attn.indexer.index_qk_proj', 'Index queries + key']],
        [
          ['self_attn.indexer.q_layernorm', 'Index query scales'],
          ['self_attn.indexer.k_layernorm', 'Index key scales'],
        ],
        'For each head, use softmax(QKᵀ ÷ 16) to weight cached values. Apply sigmoid gates and join 16 heads of width 256.',
        [['self_attn.o_proj', 'Attention output']],
        'Add the 2,048-value update to each stream using its saved factor.',
      ],
      ['attention', 'Head weights'],
    )
  } else {
    add(
      'Update recurrent memory',
      'sky',
      [
        [
          ['linear_attn.in_proj_qkv', 'Queries, keys, values'],
          ['linear_attn.in_proj_a', 'Decay'],
          ['linear_attn.in_proj_b', 'Write'],
          ['linear_attn.in_proj_z', 'Output gate'],
        ],
        'Filter the QKV branch over four positions. A separate decay branch uses a learned bias and time scale.',
        [
          ['linear_attn.conv1d', 'QKV convolution'],
          ['linear_attn.dt_bias', 'Decay bias'],
          ['linear_attn.A_log', 'Log time scales'],
        ],
        'Each of 32 heads decays its memory, writes a gated prediction error, then reads with its query.',
        [['linear_attn.norm', 'Readout scales']],
        'Gate the normalized results with sigmoid. Join 32 heads of width 128.',
        [['linear_attn.out_proj', 'Memory output']],
        'Add the 2,048-value update to each stream using its saved factor.',
      ],
      ['attention', 'Memory gates'],
    )
  }
  add('Mix the updated streams', 'violet', mixer('mlp_hyper_connection'), ['residual', 'Streams'])
  add(
    'Choose the experts',
    'violet',
    [
      [
        ['mlp.gate', 'Router'],
        ['mlp.shared_expert_gate', 'Shared gate'],
      ],
      `Softmax the eight highest router scores. Expert #${info.ids[0]} takes ${pct(info.scores[0])} of that mix. A separate sigmoid weights the shared branch at ${pct(info.shared)}.`,
    ],
    ['experts', 'Router scores'],
  )
  add(
    'Run eight routed experts',
    'violet',
    [
      'The leading axis counts 256 experts. Only eight slices of each bank are used.',
      ...expert('mlp.switch_mlp', 'Routed'),
      'Multiply each result by its routing weight and sum.',
    ],
    ['experts', 'Selected experts'],
  )
  add(
    'Run the shared expert in parallel',
    'gold',
    [
      ...expert('mlp.shared_expert', 'Shared'),
      'Multiply by the shared gate. Combine with the routed sum, then add the result to each stream using the second mixer’s factors.',
    ],
    ['shared', 'Shared values'],
  )
  if (layer === N)
    add(
      'Predict the next token',
      'gold',
      [
        ...mixer('hyper_connection_mixer'),
        [['lm_head', 'Vocabulary projection']],
        `One dot product per row gives 248,320 logits. The highest score belongs to “${esc(clean(pass.choices[0][1]))}”.`,
      ],
      ['math', 'Full dot product'],
    )
  return sections
}

export function flowPanel({ layer, pass }) {
  const dims = {
    ...shapes.bookends,
    ...shapes.common,
    ...(sparse(layer) ? shapes.sparse : shapes.delta),
    ...shapes.ple,
  }
  const nodes = row =>
    row
      .map(
        ([key, title]) => `<button data-matrix="${key}" title="${key}">
    <span>${title} ${icon('ArrowUpRight', 13)}</span><code>${dims[key].map(num).join(' × ')}</code></button>`,
      )
      .join('')
  const sections = flowSections(layer, pass)
  const content = sections
    .map(
      ({ title, color, parts, link }, i) => `
    <section style="--tone:var(--${color})"><b>${two(i + 1)}</b>
      <div><h3>${title}</h3><button class="inline-button" data-open="${link[0]}">${link[1]} ${icon('ArrowUpRight', 14)}</button></div>
      ${parts
        .map(row =>
          typeof row === 'string' ? `<p>${row}</p>` : `<div class="flow-nodes">${nodes(row)}</div>`,
        )
        .join('')}
    </section>`,
    )
    .join('')
  return {
    title: 'Matrix flow',
    kicker: `Layer ${two(layer)}  /  ${esc(clean(pass.text))}  /  ID ${pass.id}`,
    body: `<div class="dialog-tools flow-tools">${layerChooser(layer)}
      <p class="fine">Follow the arrows down. Open any tensor to inspect its weights. Projection shapes list outputs × inputs.</p></div>
      <div class="flow-path">
        ${layer === 1 ? '' : `<div class="flow-edge">Four streams from layer ${two(layer - 1)}</div>`}
        ${content}
        ${layer === N ? '' : `<button class="flow-edge" data-follow="${layer + 1}">Continue to layer ${two(layer + 1)} ${icon('ArrowRight', 15)}</button>`}
      </div>`,
  }
}
