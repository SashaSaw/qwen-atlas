async function ef(i){let e=await fetch(i);if(!e.ok)throw Error("Recording unavailable. Reload the page to retry.");return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function tf(i){let e=JSON.parse(new TextDecoder().decode(await ef("trace.bin")));if(!e.at(-1)?.complete)throw Error("Incomplete recording");let t=new Map,n=42*2048,{chunkSize:r,rows:s}=i;function a(o){if(t.has(o))return t.get(o);let c=ef("vectors-"+o+".bin").then(l=>{let u=new Uint8Array(l),f=Math.min(r,s-o*r)*n;if(u.length!==2*f)throw Error("Incomplete vector data");let h=new Uint16Array(f);for(let d=0;d<f;d++)h[d]=u[d]|u[d+f]<<8;return c.values=h,h}).catch(l=>{throw t.delete(o),l});return t.set(o,c),t.size>6&&t.delete(t.keys().next().value),c}return{events:e,cached(o){let c=o.map(l=>{let u=t.get(Math.floor(l.row/r))?.values,f=l.row%r*n;return u?.subarray(f,f+n)});return c.every(Boolean)?c:null},async vectors(o){return Promise.all(o.map(async c=>{let l=await a(Math.floor(c.row/r)),u=c.row%r*n;return l.subarray(u,u+n)}))},prefetch(o){let c=Math.floor(o.row/r)+1;c*r<s&&a(c).catch(()=>{})}}}function nf(i,e,t,n,r){if(r||t===4&&e!==4)return i.at(-1);if(!(e===4&&t!==4))return i[Math.min(n,i.length-1)]}function rf(i,e){if(e.predicted<0||[248044,248046].includes(e.predicted))return!1;i.firstOutput??=e.elapsed,i.generated++;let t=e.elapsed-i.firstOutput;return t>0&&(i.rate=(i.generated-1)/t),!0}function sf(i,e,t){let{card:n,frames:r,length:s}=i,a=n.querySelector(".rate"),o=e?.rate==null?"\u2014":e.rate.toFixed(1);if(a.textContent=o+" tok/s",a.title="Average inference speed through this token, excluding prompt and stop tokens",e===i.shown&&t===i.history)return;i.shown=e,i.history=t;let c=n.querySelector(".answer"),l=n.querySelector(".state");if(!e){c.textContent="No output yet",l.textContent="Waiting";return}let u=c.scrollHeight-c.scrollTop-c.clientHeight<10,f=e.predicted<0,h=f?e.pos+1:e.count,d=f?"Prompt":e.done?"Done":t?"Replay":"Live";if(l.textContent=d+" \xB7 "+h,l.title=f?h+" of "+s+" prompt tokens":h+" output tokens",t){let g=r[e.pos-1]?.output||"",y=document.createElement("mark");if(f){let m=r.slice(Math.max(0,e.pos-40),e.pos).map(p=>p.text).join("");y.textContent=e.text,c.replaceChildren(m,y)}else{let m=Math.min(g.length,e.output.length);for(;m&&!e.output.startsWith(g.slice(0,m));)m--;y.textContent=e.output.slice(m),c.replaceChildren(e.output.slice(0,m),y)}y.title="Input #"+e.token+" "+JSON.stringify(e.text)+(f?"":" \u2192 #"+e.predicted),c.scrollTop=c.scrollHeight}else c.textContent=e.output||"Reading prompt\u2026 "+(e.pos+1)+" / "+s,u&&(c.scrollTop=e.done?0:c.scrollHeight)}var Ns=class{total=0;peak=0;longest=0;window=[];beginPhase(){this.window=[]}output(e,t){for(this.total++,this.longest=Math.max(this.longest,t),this.window.push(e);this.window[0]<=e-1;)this.window.shift();return this.peak=Math.max(this.peak,this.window.length),this.window.length}};function af(i){let e=document.getElementById("memory"),t=r=>(r/2**30).toFixed(1);async function n(){try{let r=await fetch("/memory.json",{headers:{"X-Atlas-Session":i}}),s=r.ok&&await r.json();if(!s)throw Error("Unavailable");let{used:a,total:o,footprint:c,metal:l}=s;document.getElementById("macUsage").textContent=t(a)+" / "+Math.round(o/2**30)+" GiB",document.getElementById("engineUsage").textContent=t(c)+" GiB",e.title="Estimated Mac usage includes wired, non-purgeable anonymous and compressed memory. inferd shows the runner\u2019s physical footprint. Metal allocations overlap these readings ("+t(l)+" GiB).",e.style.setProperty("--used",Math.min(100,100*a/o)+"%")}catch{document.getElementById("macUsage").textContent="\u2014",document.getElementById("engineUsage").textContent="\u2014",e.title="Memory readings unavailable",e.style.setProperty("--used","0%")}setTimeout(n,document.hidden?5e3:1e3)}n()}var dn=Uint8Array,$i=Uint16Array,_p=Int32Array,of=new dn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),lf=new dn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),yp=new dn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),cf=function(i,e){for(var t=new $i(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new _p(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},uf=cf(of,2),ff=uf.b,vp=uf.r;ff[28]=258,vp[258]=28;var hf=cf(lf,0),Sp=hf.b,U1=hf.r,ll=new $i(32768);for($e=0;$e<32768;++$e)Zn=($e&43690)>>1|($e&21845)<<1,Zn=(Zn&52428)>>2|(Zn&13107)<<2,Zn=(Zn&61680)>>4|(Zn&3855)<<4,ll[$e]=((Zn&65280)>>8|(Zn&255)<<8)>>1;var Zn,$e,Ur=(function(i,e,t){for(var n=i.length,r=0,s=new $i(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new $i(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new $i(1<<e);var c=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],u=e-i[r],f=a[i[r]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[ll[f]>>c]=l}else for(o=new $i(n),r=0;r<n;++r)i[r]&&(o[r]=ll[a[i[r]-1]++]>>15-i[r]);return o}),Fr=new dn(288);for($e=0;$e<144;++$e)Fr[$e]=8;var $e;for($e=144;$e<256;++$e)Fr[$e]=9;var $e;for($e=256;$e<280;++$e)Fr[$e]=7;var $e;for($e=280;$e<288;++$e)Fr[$e]=8;var $e,df=new dn(32);for($e=0;$e<32;++$e)df[$e]=5;var $e;var Mp=Ur(Fr,9,1);var wp=Ur(df,5,1),al=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Sn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},ol=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},bp=function(i){return(i+7)/8|0},Ap=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new dn(i.subarray(e,t))};var Tp=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Jn=function(i,e,t){var n=new Error(e||Tp[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Jn),!t)throw n;return n},Ep=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new dn(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new dn(r*3));var l=function(Ce){var Ze=t.length;if(Ce>Ze){var Qe=new dn(Math.max(Ze*2,Ce));Qe.set(t),t=Qe}},u=e.f||0,f=e.p||0,h=e.b||0,d=e.l,g=e.d,y=e.m,m=e.n,p=r*8;do{if(!d){u=Sn(i,f,1);var _=Sn(i,f+1,3);if(f+=3,_)if(_==1)d=Mp,g=wp,y=9,m=5;else if(_==2){var T=Sn(i,f,31)+257,x=Sn(i,f+10,15)+4,M=T+Sn(i,f+5,31)+1;f+=14;for(var N=new dn(M),R=new dn(19),P=0;P<x;++P)R[yp[P]]=Sn(i,f+P*3,7);f+=x*3;for(var D=al(R),z=(1<<D)-1,L=Ur(R,D,1),P=0;P<M;){var H=L[Sn(i,f,z)];f+=H&15;var b=H>>4;if(b<16)N[P++]=b;else{var q=0,G=0;for(b==16?(G=3+Sn(i,f,3),f+=2,q=N[P-1]):b==17?(G=3+Sn(i,f,7),f+=3):b==18&&(G=11+Sn(i,f,127),f+=7);G--;)N[P++]=q}}var te=N.subarray(0,T),V=N.subarray(T);y=al(te),m=al(V),d=Ur(te,y,1),g=Ur(V,m,1)}else Jn(1);else{var b=bp(f)+4,w=i[b-4]|i[b-3]<<8,A=b+w;if(A>r){c&&Jn(0);break}o&&l(h+w),t.set(i.subarray(b,A),h),e.b=h+=w,e.p=f=A*8,e.f=u;continue}if(f>p){c&&Jn(0);break}}o&&l(h+131072);for(var K=(1<<y)-1,ee=(1<<m)-1,_e=f;;_e=f){var q=d[ol(i,f)&K],be=q>>4;if(f+=q&15,f>p){c&&Jn(0);break}if(q||Jn(2),be<256)t[h++]=be;else if(be==256){_e=f,d=null;break}else{var j=be-254;if(be>264){var P=be-257,oe=of[P];j=Sn(i,f,(1<<oe)-1)+ff[P],f+=oe}var ye=g[ol(i,f)&ee],Ae=ye>>4;ye||Jn(3),f+=ye&15;var V=Sp[Ae];if(Ae>3){var oe=lf[Ae];V+=ol(i,f)&(1<<oe)-1,f+=oe}if(f>p){c&&Jn(0);break}o&&l(h+131072);var de=h+j;if(h<V){var Ie=s-V,gt=Math.min(V,de);for(Ie+h<0&&Jn(3);h<gt;++h)t[h]=n[Ie+h]}for(;h<de;++h)t[h]=t[h-V]}}e.l=d,e.p=_e,e.b=h,e.f=u,d&&(u=1,e.m=y,e.d=g,e.n=m)}while(!u);return h!=t.length&&a?Ap(t,0,h):t.subarray(0,h)};var Cp=new dn(0);function pf(i,e){return Ep(i,{i:2},e&&e.out,e&&e.dictionary)}var Rp=typeof TextDecoder<"u"&&new TextDecoder,Pp=0;try{Rp.decode(Cp,{stream:!0}),Pp=1}catch{}var cl={architectures:["Qwen4MoeForConditionalGeneration"],image_token_id:248056,language_model_only:!1,model_type:"qwen4_moe",text_config:{attention_bias:!1,attention_dropout:0,bos_token_id:248044,dtype:"bfloat16",eos_token_id:248044,full_attention_interval:4,hc_count:4,hc_lowrank:256,head_dim:256,heads_per_ngram:8,hidden_act:"silu",hidden_size:2048,indexer_budget:2048,indexer_compress_ratio:4,indexer_head_dim:128,indexer_kv_heads:1,indexer_n_heads:4,initializer_range:.02,layer_types:["linear_attention","linear_attention","linear_attention","full_attention","linear_attention","linear_attention","linear_attention","full_attention","linear_attention","linear_attention","linear_attention","full_attention","linear_attention","linear_attention","linear_attention","full_attention","linear_attention","linear_attention","linear_attention","full_attention","linear_attention","linear_attention","linear_attention","full_attention","linear_attention","linear_attention","linear_attention","full_attention","linear_attention","linear_attention","linear_attention","full_attention","linear_attention","linear_attention","linear_attention","full_attention","linear_attention","linear_attention","linear_attention","full_attention"],linear_conv_kernel_dim:4,linear_key_head_dim:128,linear_num_key_heads:16,linear_num_value_heads:32,linear_value_head_dim:128,make_ngram_vocab_size_divisible_by:512,mamba_ssm_dtype:"float32",max_position_embeddings:1048576,model_type:"qwen4_moe_text",moe_intermediate_size:512,mtp:{hybrid:!0,layer_types:["full_attention"],mtp_use_hidden_state_from_layer:null,num_hidden_layers:1,rope_theta:1e7},mtp_num_hidden_layers:1,mtp_use_dedicated_embeddings:!1,ngram_size:3,ngram_vocab_size_base:1e7,num_attention_heads:16,num_experts:256,num_experts_per_tok:8,num_hidden_layers:40,num_key_value_heads:2,output_gate_type:"sigmoid",output_router_logits:!1,pad_token_id:null,partial_rotary_factor:.25,ple_conv_kernel_size:4,ple_embed_dim:2048,ple_layer_ids:[2],rms_norm_eps:1e-6,rope_parameters:{mrope_interleaved:!0,mrope_section:[11,11,10],partial_rotary_factor:.25,rope_theta:1e7,rope_type:"default"},router_aux_loss_coef:.001,shared_expert_intermediate_size:512,split_ngram_parts:128,tie_word_embeddings:!1,use_cache:!0,vocab_size:248320},tie_word_embeddings:!1,transformers_version:"5.26.0.dev0",video_token_id:248057,vision_config:{deepstack_visual_indexes:[],depth:27,hidden_act:"gelu_pytorch_tanh",hidden_size:1152,in_channels:3,initializer_range:.02,intermediate_size:4304,model_type:"qwen4_moe_vision",num_heads:16,num_position_embeddings:2304,out_hidden_size:2048,patch_size:16,spatial_merge_size:2,temporal_patch_size:2},vision_end_token_id:248054,vision_start_token_id:248053};var mf={bookends:{lm_head:[248320,2048],embed_tokens:[248320,2048],"hyper_connection_mixer.hc_norm":[8192],"hyper_connection_mixer.input_mix_weight_down":[256,8192],"hyper_connection_mixer.input_mix_weight_up":[8192,256]},common:{"attn_hyper_connection.hc_norm":[8192],"attn_hyper_connection.input_mix_weight_down":[260,8192],"attn_hyper_connection.input_mix_weight_up":[8192,256],"mlp.gate":[256,2048],"mlp.shared_expert.down_proj":[2048,512],"mlp.shared_expert.gate_proj":[512,2048],"mlp.shared_expert.up_proj":[512,2048],"mlp.shared_expert_gate":[1,2048],"mlp.switch_mlp.down_proj":[256,2048,512],"mlp.switch_mlp.gate_proj":[256,512,2048],"mlp.switch_mlp.up_proj":[256,512,2048],"mlp_hyper_connection.hc_norm":[8192],"mlp_hyper_connection.input_mix_weight_down":[260,8192],"mlp_hyper_connection.input_mix_weight_up":[8192,256]},delta:{"linear_attn.A_log":[32],"linear_attn.conv1d":[8192,4,1],"linear_attn.dt_bias":[32],"linear_attn.in_proj_a":[32,2048],"linear_attn.in_proj_b":[32,2048],"linear_attn.in_proj_qkv":[8192,2048],"linear_attn.in_proj_z":[4096,2048],"linear_attn.norm":[128],"linear_attn.out_proj":[2048,4096]},ple:{"ple.conv1d":[8192,4,1],"ple.key_proj":[8192,2048],"ple.norm_conv":[8192],"ple.norm_key":[8192],"ple.norm_query":[8192],"ple.ple_embedding.ngram_embedding.0":[10000019,128],"ple.ple_embedding.ngram_embedding.1":[10000079,128],"ple.ple_embedding.ngram_embedding.10":[10000247,128],"ple.ple_embedding.ngram_embedding.11":[10000253,128],"ple.ple_embedding.ngram_embedding.12":[10000261,128],"ple.ple_embedding.ngram_embedding.13":[10000271,128],"ple.ple_embedding.ngram_embedding.14":[10000303,128],"ple.ple_embedding.ngram_embedding.15":[10000339,128],"ple.ple_embedding.ngram_embedding.2":[10000103,128],"ple.ple_embedding.ngram_embedding.3":[10000121,128],"ple.ple_embedding.ngram_embedding.4":[10000139,128],"ple.ple_embedding.ngram_embedding.5":[10000141,128],"ple.ple_embedding.ngram_embedding.6":[10000169,128],"ple.ple_embedding.ngram_embedding.7":[10000189,128],"ple.ple_embedding.ngram_embedding.8":[10000223,128],"ple.ple_embedding.ngram_embedding.9":[10000229,128],"ple.value_proj":[2048,2048]},sparse:{"self_attn.indexer.index_qk_proj":[640,2048],"self_attn.indexer.k_layernorm":[128],"self_attn.indexer.q_layernorm":[128],"self_attn.k_norm":[256],"self_attn.k_proj":[512,2048],"self_attn.o_proj":[2048,4096],"self_attn.q_norm":[256],"self_attn.q_proj":[8192,2048],"self_attn.v_proj":[512,2048]},vision:{"blocks.*.attn.proj.bias":[1152],"blocks.*.attn.proj":[1152,1152],"blocks.*.attn.qkv.bias":[3456],"blocks.*.attn.qkv":[3456,1152],"blocks.*.mlp.linear_fc1.bias":[4304],"blocks.*.mlp.linear_fc1":[4304,1152],"blocks.*.mlp.linear_fc2.bias":[1152],"blocks.*.mlp.linear_fc2":[1152,4304],"blocks.*.norm1.bias":[1152],"blocks.*.norm1":[1152],"blocks.*.norm2.bias":[1152],"blocks.*.norm2":[1152],"merger.linear_fc1.bias":[4608],"merger.linear_fc1":[4608,4608],"merger.linear_fc2.bias":[2048],"merger.linear_fc2":[2048,4608],"merger.norm.bias":[1152],"merger.norm":[1152],"patch_embed.proj.bias":[1152],"patch_embed.proj":[1152,1536],pos_embed:[2304,1152]}};var ul={lm_head:[0,16,16],embed_tokens:[256,16,16],"hyper_connection_mixer.hc_norm":[512,16,16],"hyper_connection_mixer.input_mix_weight_down":[768,16,16],"hyper_connection_mixer.input_mix_weight_up":[1024,16,16],"layers.0.attn_hyper_connection.hc_norm":[1280,16,16],"layers.0.attn_hyper_connection.input_mix_weight_down":[1536,16,16],"layers.0.attn_hyper_connection.input_mix_weight_up":[1792,16,16],"layers.0.linear_attn.A_log":[2048,2,16],"layers.0.linear_attn.conv1d":[2080,16,4],"layers.0.linear_attn.dt_bias":[2144,2,16],"layers.0.linear_attn.in_proj_a":[2176,16,16],"layers.0.linear_attn.in_proj_b":[2432,16,16],"layers.0.linear_attn.in_proj_qkv":[2688,16,16],"layers.0.linear_attn.in_proj_qkv[0]":[2944,1,2048],"layers.0.linear_attn.in_proj_z":[4992,16,16],"layers.0.linear_attn.norm":[5248,8,16],"layers.0.linear_attn.out_proj":[5376,16,16],"layers.0.mlp.gate":[5632,16,16],"layers.0.mlp.gate[0]":[5888,1,2048],"layers.0.mlp.shared_expert.down_proj":[7936,16,16],"layers.0.mlp.shared_expert.gate_proj":[8192,16,16],"layers.0.mlp.shared_expert.up_proj":[8448,16,16],"layers.0.mlp.shared_expert_gate":[8704,1,16],"layers.0.mlp.shared_expert_gate[0]":[8720,1,2048],"layers.0.mlp.switch_mlp.down_proj":[10768,16,16],"layers.0.mlp.switch_mlp.gate_proj":[11024,16,16],"layers.0.mlp.switch_mlp.up_proj":[11280,16,16],"layers.0.mlp_hyper_connection.hc_norm":[11536,16,16],"layers.0.mlp_hyper_connection.input_mix_weight_down":[11792,16,16],"layers.0.mlp_hyper_connection.input_mix_weight_up":[12048,16,16],"layers.1.attn_hyper_connection.hc_norm":[12304,16,16],"layers.1.attn_hyper_connection.input_mix_weight_down":[12560,16,16],"layers.1.attn_hyper_connection.input_mix_weight_up":[12816,16,16],"layers.1.linear_attn.A_log":[13072,2,16],"layers.1.linear_attn.conv1d":[13104,16,4],"layers.1.linear_attn.dt_bias":[13168,2,16],"layers.1.linear_attn.in_proj_a":[13200,16,16],"layers.1.linear_attn.in_proj_b":[13456,16,16],"layers.1.linear_attn.in_proj_qkv":[13712,16,16],"layers.1.linear_attn.in_proj_qkv[0]":[13968,1,2048],"layers.1.linear_attn.in_proj_z":[16016,16,16],"layers.1.linear_attn.norm":[16272,8,16],"layers.1.linear_attn.out_proj":[16400,16,16],"layers.1.mlp.gate":[16656,16,16],"layers.1.mlp.gate[0]":[16912,1,2048],"layers.1.mlp.shared_expert.down_proj":[18960,16,16],"layers.1.mlp.shared_expert.gate_proj":[19216,16,16],"layers.1.mlp.shared_expert.up_proj":[19472,16,16],"layers.1.mlp.shared_expert_gate":[19728,1,16],"layers.1.mlp.shared_expert_gate[0]":[19744,1,2048],"layers.1.mlp.switch_mlp.down_proj":[21792,16,16],"layers.1.mlp.switch_mlp.gate_proj":[22048,16,16],"layers.1.mlp.switch_mlp.up_proj":[22304,16,16],"layers.1.mlp_hyper_connection.hc_norm":[22560,16,16],"layers.1.mlp_hyper_connection.input_mix_weight_down":[22816,16,16],"layers.1.mlp_hyper_connection.input_mix_weight_up":[23072,16,16],"layers.1.ple.conv1d":[23328,16,4],"layers.1.ple.key_proj":[23392,16,16],"layers.1.ple.norm_conv":[23648,16,16],"layers.1.ple.norm_key":[23904,16,16],"layers.1.ple.norm_query":[24160,16,16],"layers.1.ple.ple_embedding.ngram_embedding.0":[24416,16,16],"layers.1.ple.ple_embedding.ngram_embedding.1":[24672,16,16],"layers.1.ple.ple_embedding.ngram_embedding.10":[24928,16,16],"layers.1.ple.ple_embedding.ngram_embedding.11":[25184,16,16],"layers.1.ple.ple_embedding.ngram_embedding.12":[25440,16,16],"layers.1.ple.ple_embedding.ngram_embedding.13":[25696,16,16],"layers.1.ple.ple_embedding.ngram_embedding.14":[25952,16,16],"layers.1.ple.ple_embedding.ngram_embedding.15":[26208,16,16],"layers.1.ple.ple_embedding.ngram_embedding.2":[26464,16,16],"layers.1.ple.ple_embedding.ngram_embedding.3":[26720,16,16],"layers.1.ple.ple_embedding.ngram_embedding.4":[26976,16,16],"layers.1.ple.ple_embedding.ngram_embedding.5":[27232,16,16],"layers.1.ple.ple_embedding.ngram_embedding.6":[27488,16,16],"layers.1.ple.ple_embedding.ngram_embedding.7":[27744,16,16],"layers.1.ple.ple_embedding.ngram_embedding.8":[28e3,16,16],"layers.1.ple.ple_embedding.ngram_embedding.9":[28256,16,16],"layers.1.ple.value_proj":[28512,16,16],"layers.10.attn_hyper_connection.hc_norm":[28768,16,16],"layers.10.attn_hyper_connection.input_mix_weight_down":[29024,16,16],"layers.10.attn_hyper_connection.input_mix_weight_up":[29280,16,16],"layers.10.linear_attn.A_log":[29536,2,16],"layers.10.linear_attn.conv1d":[29568,16,4],"layers.10.linear_attn.dt_bias":[29632,2,16],"layers.10.linear_attn.in_proj_a":[29664,16,16],"layers.10.linear_attn.in_proj_b":[29920,16,16],"layers.10.linear_attn.in_proj_qkv":[30176,16,16],"layers.10.linear_attn.in_proj_qkv[0]":[30432,1,2048],"layers.10.linear_attn.in_proj_z":[32480,16,16],"layers.10.linear_attn.norm":[32736,8,16],"layers.10.linear_attn.out_proj":[32864,16,16],"layers.10.mlp.gate":[33120,16,16],"layers.10.mlp.gate[0]":[33376,1,2048],"layers.10.mlp.shared_expert.down_proj":[35424,16,16],"layers.10.mlp.shared_expert.gate_proj":[35680,16,16],"layers.10.mlp.shared_expert.up_proj":[35936,16,16],"layers.10.mlp.shared_expert_gate":[36192,1,16],"layers.10.mlp.shared_expert_gate[0]":[36208,1,2048],"layers.10.mlp.switch_mlp.down_proj":[38256,16,16],"layers.10.mlp.switch_mlp.gate_proj":[38512,16,16],"layers.10.mlp.switch_mlp.up_proj":[38768,16,16],"layers.10.mlp_hyper_connection.hc_norm":[39024,16,16],"layers.10.mlp_hyper_connection.input_mix_weight_down":[39280,16,16],"layers.10.mlp_hyper_connection.input_mix_weight_up":[39536,16,16],"layers.11.attn_hyper_connection.hc_norm":[39792,16,16],"layers.11.attn_hyper_connection.input_mix_weight_down":[40048,16,16],"layers.11.attn_hyper_connection.input_mix_weight_up":[40304,16,16],"layers.11.mlp.gate":[40560,16,16],"layers.11.mlp.gate[0]":[40816,1,2048],"layers.11.mlp.shared_expert.down_proj":[42864,16,16],"layers.11.mlp.shared_expert.gate_proj":[43120,16,16],"layers.11.mlp.shared_expert.up_proj":[43376,16,16],"layers.11.mlp.shared_expert_gate":[43632,1,16],"layers.11.mlp.shared_expert_gate[0]":[43648,1,2048],"layers.11.mlp.switch_mlp.down_proj":[45696,16,16],"layers.11.mlp.switch_mlp.gate_proj":[45952,16,16],"layers.11.mlp.switch_mlp.up_proj":[46208,16,16],"layers.11.mlp_hyper_connection.hc_norm":[46464,16,16],"layers.11.mlp_hyper_connection.input_mix_weight_down":[46720,16,16],"layers.11.mlp_hyper_connection.input_mix_weight_up":[46976,16,16],"layers.11.self_attn.indexer.index_qk_proj":[47232,16,16],"layers.11.self_attn.indexer.k_layernorm":[47488,8,16],"layers.11.self_attn.indexer.q_layernorm":[47616,8,16],"layers.11.self_attn.k_norm":[47744,16,16],"layers.11.self_attn.k_proj":[48e3,16,16],"layers.11.self_attn.o_proj":[48256,16,16],"layers.11.self_attn.q_norm":[48512,16,16],"layers.11.self_attn.q_proj":[48768,16,16],"layers.11.self_attn.q_proj[0]":[49024,1,2048],"layers.11.self_attn.v_proj":[51072,16,16],"layers.12.attn_hyper_connection.hc_norm":[51328,16,16],"layers.12.attn_hyper_connection.input_mix_weight_down":[51584,16,16],"layers.12.attn_hyper_connection.input_mix_weight_up":[51840,16,16],"layers.12.linear_attn.A_log":[52096,2,16],"layers.12.linear_attn.conv1d":[52128,16,4],"layers.12.linear_attn.dt_bias":[52192,2,16],"layers.12.linear_attn.in_proj_a":[52224,16,16],"layers.12.linear_attn.in_proj_b":[52480,16,16],"layers.12.linear_attn.in_proj_qkv":[52736,16,16],"layers.12.linear_attn.in_proj_qkv[0]":[52992,1,2048],"layers.12.linear_attn.in_proj_z":[55040,16,16],"layers.12.linear_attn.norm":[55296,8,16],"layers.12.linear_attn.out_proj":[55424,16,16],"layers.12.mlp.gate":[55680,16,16],"layers.12.mlp.gate[0]":[55936,1,2048],"layers.12.mlp.shared_expert.down_proj":[57984,16,16],"layers.12.mlp.shared_expert.gate_proj":[58240,16,16],"layers.12.mlp.shared_expert.up_proj":[58496,16,16],"layers.12.mlp.shared_expert_gate":[58752,1,16],"layers.12.mlp.shared_expert_gate[0]":[58768,1,2048],"layers.12.mlp.switch_mlp.down_proj":[60816,16,16],"layers.12.mlp.switch_mlp.gate_proj":[61072,16,16],"layers.12.mlp.switch_mlp.up_proj":[61328,16,16],"layers.12.mlp_hyper_connection.hc_norm":[61584,16,16],"layers.12.mlp_hyper_connection.input_mix_weight_down":[61840,16,16],"layers.12.mlp_hyper_connection.input_mix_weight_up":[62096,16,16],"layers.13.attn_hyper_connection.hc_norm":[62352,16,16],"layers.13.attn_hyper_connection.input_mix_weight_down":[62608,16,16],"layers.13.attn_hyper_connection.input_mix_weight_up":[62864,16,16],"layers.13.linear_attn.A_log":[63120,2,16],"layers.13.linear_attn.conv1d":[63152,16,4],"layers.13.linear_attn.dt_bias":[63216,2,16],"layers.13.linear_attn.in_proj_a":[63248,16,16],"layers.13.linear_attn.in_proj_b":[63504,16,16],"layers.13.linear_attn.in_proj_qkv":[63760,16,16],"layers.13.linear_attn.in_proj_qkv[0]":[64016,1,2048],"layers.13.linear_attn.in_proj_z":[66064,16,16],"layers.13.linear_attn.norm":[66320,8,16],"layers.13.linear_attn.out_proj":[66448,16,16],"layers.13.mlp.gate":[66704,16,16],"layers.13.mlp.gate[0]":[66960,1,2048],"layers.13.mlp.shared_expert.down_proj":[69008,16,16],"layers.13.mlp.shared_expert.gate_proj":[69264,16,16],"layers.13.mlp.shared_expert.up_proj":[69520,16,16],"layers.13.mlp.shared_expert_gate":[69776,1,16],"layers.13.mlp.shared_expert_gate[0]":[69792,1,2048],"layers.13.mlp.switch_mlp.down_proj":[71840,16,16],"layers.13.mlp.switch_mlp.gate_proj":[72096,16,16],"layers.13.mlp.switch_mlp.up_proj":[72352,16,16],"layers.13.mlp_hyper_connection.hc_norm":[72608,16,16],"layers.13.mlp_hyper_connection.input_mix_weight_down":[72864,16,16],"layers.13.mlp_hyper_connection.input_mix_weight_up":[73120,16,16],"layers.14.attn_hyper_connection.hc_norm":[73376,16,16],"layers.14.attn_hyper_connection.input_mix_weight_down":[73632,16,16],"layers.14.attn_hyper_connection.input_mix_weight_up":[73888,16,16],"layers.14.linear_attn.A_log":[74144,2,16],"layers.14.linear_attn.conv1d":[74176,16,4],"layers.14.linear_attn.dt_bias":[74240,2,16],"layers.14.linear_attn.in_proj_a":[74272,16,16],"layers.14.linear_attn.in_proj_b":[74528,16,16],"layers.14.linear_attn.in_proj_qkv":[74784,16,16],"layers.14.linear_attn.in_proj_qkv[0]":[75040,1,2048],"layers.14.linear_attn.in_proj_z":[77088,16,16],"layers.14.linear_attn.norm":[77344,8,16],"layers.14.linear_attn.out_proj":[77472,16,16],"layers.14.mlp.gate":[77728,16,16],"layers.14.mlp.gate[0]":[77984,1,2048],"layers.14.mlp.shared_expert.down_proj":[80032,16,16],"layers.14.mlp.shared_expert.gate_proj":[80288,16,16],"layers.14.mlp.shared_expert.up_proj":[80544,16,16],"layers.14.mlp.shared_expert_gate":[80800,1,16],"layers.14.mlp.shared_expert_gate[0]":[80816,1,2048],"layers.14.mlp.switch_mlp.down_proj":[82864,16,16],"layers.14.mlp.switch_mlp.gate_proj":[83120,16,16],"layers.14.mlp.switch_mlp.up_proj":[83376,16,16],"layers.14.mlp_hyper_connection.hc_norm":[83632,16,16],"layers.14.mlp_hyper_connection.input_mix_weight_down":[83888,16,16],"layers.14.mlp_hyper_connection.input_mix_weight_up":[84144,16,16],"layers.15.attn_hyper_connection.hc_norm":[84400,16,16],"layers.15.attn_hyper_connection.input_mix_weight_down":[84656,16,16],"layers.15.attn_hyper_connection.input_mix_weight_up":[84912,16,16],"layers.15.mlp.gate":[85168,16,16],"layers.15.mlp.gate[0]":[85424,1,2048],"layers.15.mlp.shared_expert.down_proj":[87472,16,16],"layers.15.mlp.shared_expert.gate_proj":[87728,16,16],"layers.15.mlp.shared_expert.up_proj":[87984,16,16],"layers.15.mlp.shared_expert_gate":[88240,1,16],"layers.15.mlp.shared_expert_gate[0]":[88256,1,2048],"layers.15.mlp.switch_mlp.down_proj":[90304,16,16],"layers.15.mlp.switch_mlp.gate_proj":[90560,16,16],"layers.15.mlp.switch_mlp.up_proj":[90816,16,16],"layers.15.mlp_hyper_connection.hc_norm":[91072,16,16],"layers.15.mlp_hyper_connection.input_mix_weight_down":[91328,16,16],"layers.15.mlp_hyper_connection.input_mix_weight_up":[91584,16,16],"layers.15.self_attn.indexer.index_qk_proj":[91840,16,16],"layers.15.self_attn.indexer.k_layernorm":[92096,8,16],"layers.15.self_attn.indexer.q_layernorm":[92224,8,16],"layers.15.self_attn.k_norm":[92352,16,16],"layers.15.self_attn.k_proj":[92608,16,16],"layers.15.self_attn.o_proj":[92864,16,16],"layers.15.self_attn.q_norm":[93120,16,16],"layers.15.self_attn.q_proj":[93376,16,16],"layers.15.self_attn.q_proj[0]":[93632,1,2048],"layers.15.self_attn.v_proj":[95680,16,16],"layers.16.attn_hyper_connection.hc_norm":[95936,16,16],"layers.16.attn_hyper_connection.input_mix_weight_down":[96192,16,16],"layers.16.attn_hyper_connection.input_mix_weight_up":[96448,16,16],"layers.16.linear_attn.A_log":[96704,2,16],"layers.16.linear_attn.conv1d":[96736,16,4],"layers.16.linear_attn.dt_bias":[96800,2,16],"layers.16.linear_attn.in_proj_a":[96832,16,16],"layers.16.linear_attn.in_proj_b":[97088,16,16],"layers.16.linear_attn.in_proj_qkv":[97344,16,16],"layers.16.linear_attn.in_proj_qkv[0]":[97600,1,2048],"layers.16.linear_attn.in_proj_z":[99648,16,16],"layers.16.linear_attn.norm":[99904,8,16],"layers.16.linear_attn.out_proj":[100032,16,16],"layers.16.mlp.gate":[100288,16,16],"layers.16.mlp.gate[0]":[100544,1,2048],"layers.16.mlp.shared_expert.down_proj":[102592,16,16],"layers.16.mlp.shared_expert.gate_proj":[102848,16,16],"layers.16.mlp.shared_expert.up_proj":[103104,16,16],"layers.16.mlp.shared_expert_gate":[103360,1,16],"layers.16.mlp.shared_expert_gate[0]":[103376,1,2048],"layers.16.mlp.switch_mlp.down_proj":[105424,16,16],"layers.16.mlp.switch_mlp.gate_proj":[105680,16,16],"layers.16.mlp.switch_mlp.up_proj":[105936,16,16],"layers.16.mlp_hyper_connection.hc_norm":[106192,16,16],"layers.16.mlp_hyper_connection.input_mix_weight_down":[106448,16,16],"layers.16.mlp_hyper_connection.input_mix_weight_up":[106704,16,16],"layers.17.attn_hyper_connection.hc_norm":[106960,16,16],"layers.17.attn_hyper_connection.input_mix_weight_down":[107216,16,16],"layers.17.attn_hyper_connection.input_mix_weight_up":[107472,16,16],"layers.17.linear_attn.A_log":[107728,2,16],"layers.17.linear_attn.conv1d":[107760,16,4],"layers.17.linear_attn.dt_bias":[107824,2,16],"layers.17.linear_attn.in_proj_a":[107856,16,16],"layers.17.linear_attn.in_proj_b":[108112,16,16],"layers.17.linear_attn.in_proj_qkv":[108368,16,16],"layers.17.linear_attn.in_proj_qkv[0]":[108624,1,2048],"layers.17.linear_attn.in_proj_z":[110672,16,16],"layers.17.linear_attn.norm":[110928,8,16],"layers.17.linear_attn.out_proj":[111056,16,16],"layers.17.mlp.gate":[111312,16,16],"layers.17.mlp.gate[0]":[111568,1,2048],"layers.17.mlp.shared_expert.down_proj":[113616,16,16],"layers.17.mlp.shared_expert.gate_proj":[113872,16,16],"layers.17.mlp.shared_expert.up_proj":[114128,16,16],"layers.17.mlp.shared_expert_gate":[114384,1,16],"layers.17.mlp.shared_expert_gate[0]":[114400,1,2048],"layers.17.mlp.switch_mlp.down_proj":[116448,16,16],"layers.17.mlp.switch_mlp.gate_proj":[116704,16,16],"layers.17.mlp.switch_mlp.up_proj":[116960,16,16],"layers.17.mlp_hyper_connection.hc_norm":[117216,16,16],"layers.17.mlp_hyper_connection.input_mix_weight_down":[117472,16,16],"layers.17.mlp_hyper_connection.input_mix_weight_up":[117728,16,16],"layers.18.attn_hyper_connection.hc_norm":[117984,16,16],"layers.18.attn_hyper_connection.input_mix_weight_down":[118240,16,16],"layers.18.attn_hyper_connection.input_mix_weight_up":[118496,16,16],"layers.18.linear_attn.A_log":[118752,2,16],"layers.18.linear_attn.conv1d":[118784,16,4],"layers.18.linear_attn.dt_bias":[118848,2,16],"layers.18.linear_attn.in_proj_a":[118880,16,16],"layers.18.linear_attn.in_proj_b":[119136,16,16],"layers.18.linear_attn.in_proj_qkv":[119392,16,16],"layers.18.linear_attn.in_proj_qkv[0]":[119648,1,2048],"layers.18.linear_attn.in_proj_z":[121696,16,16],"layers.18.linear_attn.norm":[121952,8,16],"layers.18.linear_attn.out_proj":[122080,16,16],"layers.18.mlp.gate":[122336,16,16],"layers.18.mlp.gate[0]":[122592,1,2048],"layers.18.mlp.shared_expert.down_proj":[124640,16,16],"layers.18.mlp.shared_expert.gate_proj":[124896,16,16],"layers.18.mlp.shared_expert.up_proj":[125152,16,16],"layers.18.mlp.shared_expert_gate":[125408,1,16],"layers.18.mlp.shared_expert_gate[0]":[125424,1,2048],"layers.18.mlp.switch_mlp.down_proj":[127472,16,16],"layers.18.mlp.switch_mlp.gate_proj":[127728,16,16],"layers.18.mlp.switch_mlp.up_proj":[127984,16,16],"layers.18.mlp_hyper_connection.hc_norm":[128240,16,16],"layers.18.mlp_hyper_connection.input_mix_weight_down":[128496,16,16],"layers.18.mlp_hyper_connection.input_mix_weight_up":[128752,16,16],"layers.19.attn_hyper_connection.hc_norm":[129008,16,16],"layers.19.attn_hyper_connection.input_mix_weight_down":[129264,16,16],"layers.19.attn_hyper_connection.input_mix_weight_up":[129520,16,16],"layers.19.mlp.gate":[129776,16,16],"layers.19.mlp.gate[0]":[130032,1,2048],"layers.19.mlp.shared_expert.down_proj":[132080,16,16],"layers.19.mlp.shared_expert.gate_proj":[132336,16,16],"layers.19.mlp.shared_expert.up_proj":[132592,16,16],"layers.19.mlp.shared_expert_gate":[132848,1,16],"layers.19.mlp.shared_expert_gate[0]":[132864,1,2048],"layers.19.mlp.switch_mlp.down_proj":[134912,16,16],"layers.19.mlp.switch_mlp.gate_proj":[135168,16,16],"layers.19.mlp.switch_mlp.up_proj":[135424,16,16],"layers.19.mlp_hyper_connection.hc_norm":[135680,16,16],"layers.19.mlp_hyper_connection.input_mix_weight_down":[135936,16,16],"layers.19.mlp_hyper_connection.input_mix_weight_up":[136192,16,16],"layers.19.self_attn.indexer.index_qk_proj":[136448,16,16],"layers.19.self_attn.indexer.k_layernorm":[136704,8,16],"layers.19.self_attn.indexer.q_layernorm":[136832,8,16],"layers.19.self_attn.k_norm":[136960,16,16],"layers.19.self_attn.k_proj":[137216,16,16],"layers.19.self_attn.o_proj":[137472,16,16],"layers.19.self_attn.q_norm":[137728,16,16],"layers.19.self_attn.q_proj":[137984,16,16],"layers.19.self_attn.q_proj[0]":[138240,1,2048],"layers.19.self_attn.v_proj":[140288,16,16],"layers.2.attn_hyper_connection.hc_norm":[140544,16,16],"layers.2.attn_hyper_connection.input_mix_weight_down":[140800,16,16],"layers.2.attn_hyper_connection.input_mix_weight_up":[141056,16,16],"layers.2.linear_attn.A_log":[141312,2,16],"layers.2.linear_attn.conv1d":[141344,16,4],"layers.2.linear_attn.dt_bias":[141408,2,16],"layers.2.linear_attn.in_proj_a":[141440,16,16],"layers.2.linear_attn.in_proj_b":[141696,16,16],"layers.2.linear_attn.in_proj_qkv":[141952,16,16],"layers.2.linear_attn.in_proj_qkv[0]":[142208,1,2048],"layers.2.linear_attn.in_proj_z":[144256,16,16],"layers.2.linear_attn.norm":[144512,8,16],"layers.2.linear_attn.out_proj":[144640,16,16],"layers.2.mlp.gate":[144896,16,16],"layers.2.mlp.gate[0]":[145152,1,2048],"layers.2.mlp.shared_expert.down_proj":[147200,16,16],"layers.2.mlp.shared_expert.gate_proj":[147456,16,16],"layers.2.mlp.shared_expert.up_proj":[147712,16,16],"layers.2.mlp.shared_expert_gate":[147968,1,16],"layers.2.mlp.shared_expert_gate[0]":[147984,1,2048],"layers.2.mlp.switch_mlp.down_proj":[150032,16,16],"layers.2.mlp.switch_mlp.gate_proj":[150288,16,16],"layers.2.mlp.switch_mlp.up_proj":[150544,16,16],"layers.2.mlp_hyper_connection.hc_norm":[150800,16,16],"layers.2.mlp_hyper_connection.input_mix_weight_down":[151056,16,16],"layers.2.mlp_hyper_connection.input_mix_weight_up":[151312,16,16],"layers.20.attn_hyper_connection.hc_norm":[151568,16,16],"layers.20.attn_hyper_connection.input_mix_weight_down":[151824,16,16],"layers.20.attn_hyper_connection.input_mix_weight_up":[152080,16,16],"layers.20.linear_attn.A_log":[152336,2,16],"layers.20.linear_attn.conv1d":[152368,16,4],"layers.20.linear_attn.dt_bias":[152432,2,16],"layers.20.linear_attn.in_proj_a":[152464,16,16],"layers.20.linear_attn.in_proj_b":[152720,16,16],"layers.20.linear_attn.in_proj_qkv":[152976,16,16],"layers.20.linear_attn.in_proj_qkv[0]":[153232,1,2048],"layers.20.linear_attn.in_proj_z":[155280,16,16],"layers.20.linear_attn.norm":[155536,8,16],"layers.20.linear_attn.out_proj":[155664,16,16],"layers.20.mlp.gate":[155920,16,16],"layers.20.mlp.gate[0]":[156176,1,2048],"layers.20.mlp.shared_expert.down_proj":[158224,16,16],"layers.20.mlp.shared_expert.gate_proj":[158480,16,16],"layers.20.mlp.shared_expert.up_proj":[158736,16,16],"layers.20.mlp.shared_expert_gate":[158992,1,16],"layers.20.mlp.shared_expert_gate[0]":[159008,1,2048],"layers.20.mlp.switch_mlp.down_proj":[161056,16,16],"layers.20.mlp.switch_mlp.gate_proj":[161312,16,16],"layers.20.mlp.switch_mlp.up_proj":[161568,16,16],"layers.20.mlp_hyper_connection.hc_norm":[161824,16,16],"layers.20.mlp_hyper_connection.input_mix_weight_down":[162080,16,16],"layers.20.mlp_hyper_connection.input_mix_weight_up":[162336,16,16],"layers.21.attn_hyper_connection.hc_norm":[162592,16,16],"layers.21.attn_hyper_connection.input_mix_weight_down":[162848,16,16],"layers.21.attn_hyper_connection.input_mix_weight_up":[163104,16,16],"layers.21.linear_attn.A_log":[163360,2,16],"layers.21.linear_attn.conv1d":[163392,16,4],"layers.21.linear_attn.dt_bias":[163456,2,16],"layers.21.linear_attn.in_proj_a":[163488,16,16],"layers.21.linear_attn.in_proj_b":[163744,16,16],"layers.21.linear_attn.in_proj_qkv":[164e3,16,16],"layers.21.linear_attn.in_proj_qkv[0]":[164256,1,2048],"layers.21.linear_attn.in_proj_z":[166304,16,16],"layers.21.linear_attn.norm":[166560,8,16],"layers.21.linear_attn.out_proj":[166688,16,16],"layers.21.mlp.gate":[166944,16,16],"layers.21.mlp.gate[0]":[167200,1,2048],"layers.21.mlp.shared_expert.down_proj":[169248,16,16],"layers.21.mlp.shared_expert.gate_proj":[169504,16,16],"layers.21.mlp.shared_expert.up_proj":[169760,16,16],"layers.21.mlp.shared_expert_gate":[170016,1,16],"layers.21.mlp.shared_expert_gate[0]":[170032,1,2048],"layers.21.mlp.switch_mlp.down_proj":[172080,16,16],"layers.21.mlp.switch_mlp.gate_proj":[172336,16,16],"layers.21.mlp.switch_mlp.up_proj":[172592,16,16],"layers.21.mlp_hyper_connection.hc_norm":[172848,16,16],"layers.21.mlp_hyper_connection.input_mix_weight_down":[173104,16,16],"layers.21.mlp_hyper_connection.input_mix_weight_up":[173360,16,16],"layers.22.attn_hyper_connection.hc_norm":[173616,16,16],"layers.22.attn_hyper_connection.input_mix_weight_down":[173872,16,16],"layers.22.attn_hyper_connection.input_mix_weight_up":[174128,16,16],"layers.22.linear_attn.A_log":[174384,2,16],"layers.22.linear_attn.conv1d":[174416,16,4],"layers.22.linear_attn.dt_bias":[174480,2,16],"layers.22.linear_attn.in_proj_a":[174512,16,16],"layers.22.linear_attn.in_proj_b":[174768,16,16],"layers.22.linear_attn.in_proj_qkv":[175024,16,16],"layers.22.linear_attn.in_proj_qkv[0]":[175280,1,2048],"layers.22.linear_attn.in_proj_z":[177328,16,16],"layers.22.linear_attn.norm":[177584,8,16],"layers.22.linear_attn.out_proj":[177712,16,16],"layers.22.mlp.gate":[177968,16,16],"layers.22.mlp.gate[0]":[178224,1,2048],"layers.22.mlp.shared_expert.down_proj":[180272,16,16],"layers.22.mlp.shared_expert.gate_proj":[180528,16,16],"layers.22.mlp.shared_expert.up_proj":[180784,16,16],"layers.22.mlp.shared_expert_gate":[181040,1,16],"layers.22.mlp.shared_expert_gate[0]":[181056,1,2048],"layers.22.mlp.switch_mlp.down_proj":[183104,16,16],"layers.22.mlp.switch_mlp.gate_proj":[183360,16,16],"layers.22.mlp.switch_mlp.up_proj":[183616,16,16],"layers.22.mlp_hyper_connection.hc_norm":[183872,16,16],"layers.22.mlp_hyper_connection.input_mix_weight_down":[184128,16,16],"layers.22.mlp_hyper_connection.input_mix_weight_up":[184384,16,16],"layers.23.attn_hyper_connection.hc_norm":[184640,16,16],"layers.23.attn_hyper_connection.input_mix_weight_down":[184896,16,16],"layers.23.attn_hyper_connection.input_mix_weight_up":[185152,16,16],"layers.23.mlp.gate":[185408,16,16],"layers.23.mlp.gate[0]":[185664,1,2048],"layers.23.mlp.shared_expert.down_proj":[187712,16,16],"layers.23.mlp.shared_expert.gate_proj":[187968,16,16],"layers.23.mlp.shared_expert.up_proj":[188224,16,16],"layers.23.mlp.shared_expert_gate":[188480,1,16],"layers.23.mlp.shared_expert_gate[0]":[188496,1,2048],"layers.23.mlp.switch_mlp.down_proj":[190544,16,16],"layers.23.mlp.switch_mlp.gate_proj":[190800,16,16],"layers.23.mlp.switch_mlp.up_proj":[191056,16,16],"layers.23.mlp_hyper_connection.hc_norm":[191312,16,16],"layers.23.mlp_hyper_connection.input_mix_weight_down":[191568,16,16],"layers.23.mlp_hyper_connection.input_mix_weight_up":[191824,16,16],"layers.23.self_attn.indexer.index_qk_proj":[192080,16,16],"layers.23.self_attn.indexer.k_layernorm":[192336,8,16],"layers.23.self_attn.indexer.q_layernorm":[192464,8,16],"layers.23.self_attn.k_norm":[192592,16,16],"layers.23.self_attn.k_proj":[192848,16,16],"layers.23.self_attn.o_proj":[193104,16,16],"layers.23.self_attn.q_norm":[193360,16,16],"layers.23.self_attn.q_proj":[193616,16,16],"layers.23.self_attn.q_proj[0]":[193872,1,2048],"layers.23.self_attn.v_proj":[195920,16,16],"layers.24.attn_hyper_connection.hc_norm":[196176,16,16],"layers.24.attn_hyper_connection.input_mix_weight_down":[196432,16,16],"layers.24.attn_hyper_connection.input_mix_weight_up":[196688,16,16],"layers.24.linear_attn.A_log":[196944,2,16],"layers.24.linear_attn.conv1d":[196976,16,4],"layers.24.linear_attn.dt_bias":[197040,2,16],"layers.24.linear_attn.in_proj_a":[197072,16,16],"layers.24.linear_attn.in_proj_b":[197328,16,16],"layers.24.linear_attn.in_proj_qkv":[197584,16,16],"layers.24.linear_attn.in_proj_qkv[0]":[197840,1,2048],"layers.24.linear_attn.in_proj_z":[199888,16,16],"layers.24.linear_attn.norm":[200144,8,16],"layers.24.linear_attn.out_proj":[200272,16,16],"layers.24.mlp.gate":[200528,16,16],"layers.24.mlp.gate[0]":[200784,1,2048],"layers.24.mlp.shared_expert.down_proj":[202832,16,16],"layers.24.mlp.shared_expert.gate_proj":[203088,16,16],"layers.24.mlp.shared_expert.up_proj":[203344,16,16],"layers.24.mlp.shared_expert_gate":[203600,1,16],"layers.24.mlp.shared_expert_gate[0]":[203616,1,2048],"layers.24.mlp.switch_mlp.down_proj":[205664,16,16],"layers.24.mlp.switch_mlp.gate_proj":[205920,16,16],"layers.24.mlp.switch_mlp.up_proj":[206176,16,16],"layers.24.mlp_hyper_connection.hc_norm":[206432,16,16],"layers.24.mlp_hyper_connection.input_mix_weight_down":[206688,16,16],"layers.24.mlp_hyper_connection.input_mix_weight_up":[206944,16,16],"layers.25.attn_hyper_connection.hc_norm":[207200,16,16],"layers.25.attn_hyper_connection.input_mix_weight_down":[207456,16,16],"layers.25.attn_hyper_connection.input_mix_weight_up":[207712,16,16],"layers.25.linear_attn.A_log":[207968,2,16],"layers.25.linear_attn.conv1d":[208e3,16,4],"layers.25.linear_attn.dt_bias":[208064,2,16],"layers.25.linear_attn.in_proj_a":[208096,16,16],"layers.25.linear_attn.in_proj_b":[208352,16,16],"layers.25.linear_attn.in_proj_qkv":[208608,16,16],"layers.25.linear_attn.in_proj_qkv[0]":[208864,1,2048],"layers.25.linear_attn.in_proj_z":[210912,16,16],"layers.25.linear_attn.norm":[211168,8,16],"layers.25.linear_attn.out_proj":[211296,16,16],"layers.25.mlp.gate":[211552,16,16],"layers.25.mlp.gate[0]":[211808,1,2048],"layers.25.mlp.shared_expert.down_proj":[213856,16,16],"layers.25.mlp.shared_expert.gate_proj":[214112,16,16],"layers.25.mlp.shared_expert.up_proj":[214368,16,16],"layers.25.mlp.shared_expert_gate":[214624,1,16],"layers.25.mlp.shared_expert_gate[0]":[214640,1,2048],"layers.25.mlp.switch_mlp.down_proj":[216688,16,16],"layers.25.mlp.switch_mlp.gate_proj":[216944,16,16],"layers.25.mlp.switch_mlp.up_proj":[217200,16,16],"layers.25.mlp_hyper_connection.hc_norm":[217456,16,16],"layers.25.mlp_hyper_connection.input_mix_weight_down":[217712,16,16],"layers.25.mlp_hyper_connection.input_mix_weight_up":[217968,16,16],"layers.26.attn_hyper_connection.hc_norm":[218224,16,16],"layers.26.attn_hyper_connection.input_mix_weight_down":[218480,16,16],"layers.26.attn_hyper_connection.input_mix_weight_up":[218736,16,16],"layers.26.linear_attn.A_log":[218992,2,16],"layers.26.linear_attn.conv1d":[219024,16,4],"layers.26.linear_attn.dt_bias":[219088,2,16],"layers.26.linear_attn.in_proj_a":[219120,16,16],"layers.26.linear_attn.in_proj_b":[219376,16,16],"layers.26.linear_attn.in_proj_qkv":[219632,16,16],"layers.26.linear_attn.in_proj_qkv[0]":[219888,1,2048],"layers.26.linear_attn.in_proj_z":[221936,16,16],"layers.26.linear_attn.norm":[222192,8,16],"layers.26.linear_attn.out_proj":[222320,16,16],"layers.26.mlp.gate":[222576,16,16],"layers.26.mlp.gate[0]":[222832,1,2048],"layers.26.mlp.shared_expert.down_proj":[224880,16,16],"layers.26.mlp.shared_expert.gate_proj":[225136,16,16],"layers.26.mlp.shared_expert.up_proj":[225392,16,16],"layers.26.mlp.shared_expert_gate":[225648,1,16],"layers.26.mlp.shared_expert_gate[0]":[225664,1,2048],"layers.26.mlp.switch_mlp.down_proj":[227712,16,16],"layers.26.mlp.switch_mlp.gate_proj":[227968,16,16],"layers.26.mlp.switch_mlp.up_proj":[228224,16,16],"layers.26.mlp_hyper_connection.hc_norm":[228480,16,16],"layers.26.mlp_hyper_connection.input_mix_weight_down":[228736,16,16],"layers.26.mlp_hyper_connection.input_mix_weight_up":[228992,16,16],"layers.27.attn_hyper_connection.hc_norm":[229248,16,16],"layers.27.attn_hyper_connection.input_mix_weight_down":[229504,16,16],"layers.27.attn_hyper_connection.input_mix_weight_up":[229760,16,16],"layers.27.mlp.gate":[230016,16,16],"layers.27.mlp.gate[0]":[230272,1,2048],"layers.27.mlp.shared_expert.down_proj":[232320,16,16],"layers.27.mlp.shared_expert.gate_proj":[232576,16,16],"layers.27.mlp.shared_expert.up_proj":[232832,16,16],"layers.27.mlp.shared_expert_gate":[233088,1,16],"layers.27.mlp.shared_expert_gate[0]":[233104,1,2048],"layers.27.mlp.switch_mlp.down_proj":[235152,16,16],"layers.27.mlp.switch_mlp.gate_proj":[235408,16,16],"layers.27.mlp.switch_mlp.up_proj":[235664,16,16],"layers.27.mlp_hyper_connection.hc_norm":[235920,16,16],"layers.27.mlp_hyper_connection.input_mix_weight_down":[236176,16,16],"layers.27.mlp_hyper_connection.input_mix_weight_up":[236432,16,16],"layers.27.self_attn.indexer.index_qk_proj":[236688,16,16],"layers.27.self_attn.indexer.k_layernorm":[236944,8,16],"layers.27.self_attn.indexer.q_layernorm":[237072,8,16],"layers.27.self_attn.k_norm":[237200,16,16],"layers.27.self_attn.k_proj":[237456,16,16],"layers.27.self_attn.o_proj":[237712,16,16],"layers.27.self_attn.q_norm":[237968,16,16],"layers.27.self_attn.q_proj":[238224,16,16],"layers.27.self_attn.q_proj[0]":[238480,1,2048],"layers.27.self_attn.v_proj":[240528,16,16],"layers.28.attn_hyper_connection.hc_norm":[240784,16,16],"layers.28.attn_hyper_connection.input_mix_weight_down":[241040,16,16],"layers.28.attn_hyper_connection.input_mix_weight_up":[241296,16,16],"layers.28.linear_attn.A_log":[241552,2,16],"layers.28.linear_attn.conv1d":[241584,16,4],"layers.28.linear_attn.dt_bias":[241648,2,16],"layers.28.linear_attn.in_proj_a":[241680,16,16],"layers.28.linear_attn.in_proj_b":[241936,16,16],"layers.28.linear_attn.in_proj_qkv":[242192,16,16],"layers.28.linear_attn.in_proj_qkv[0]":[242448,1,2048],"layers.28.linear_attn.in_proj_z":[244496,16,16],"layers.28.linear_attn.norm":[244752,8,16],"layers.28.linear_attn.out_proj":[244880,16,16],"layers.28.mlp.gate":[245136,16,16],"layers.28.mlp.gate[0]":[245392,1,2048],"layers.28.mlp.shared_expert.down_proj":[247440,16,16],"layers.28.mlp.shared_expert.gate_proj":[247696,16,16],"layers.28.mlp.shared_expert.up_proj":[247952,16,16],"layers.28.mlp.shared_expert_gate":[248208,1,16],"layers.28.mlp.shared_expert_gate[0]":[248224,1,2048],"layers.28.mlp.switch_mlp.down_proj":[250272,16,16],"layers.28.mlp.switch_mlp.gate_proj":[250528,16,16],"layers.28.mlp.switch_mlp.up_proj":[250784,16,16],"layers.28.mlp_hyper_connection.hc_norm":[251040,16,16],"layers.28.mlp_hyper_connection.input_mix_weight_down":[251296,16,16],"layers.28.mlp_hyper_connection.input_mix_weight_up":[251552,16,16],"layers.29.attn_hyper_connection.hc_norm":[251808,16,16],"layers.29.attn_hyper_connection.input_mix_weight_down":[252064,16,16],"layers.29.attn_hyper_connection.input_mix_weight_up":[252320,16,16],"layers.29.linear_attn.A_log":[252576,2,16],"layers.29.linear_attn.conv1d":[252608,16,4],"layers.29.linear_attn.dt_bias":[252672,2,16],"layers.29.linear_attn.in_proj_a":[252704,16,16],"layers.29.linear_attn.in_proj_b":[252960,16,16],"layers.29.linear_attn.in_proj_qkv":[253216,16,16],"layers.29.linear_attn.in_proj_qkv[0]":[253472,1,2048],"layers.29.linear_attn.in_proj_z":[255520,16,16],"layers.29.linear_attn.norm":[255776,8,16],"layers.29.linear_attn.out_proj":[255904,16,16],"layers.29.mlp.gate":[256160,16,16],"layers.29.mlp.gate[0]":[256416,1,2048],"layers.29.mlp.shared_expert.down_proj":[258464,16,16],"layers.29.mlp.shared_expert.gate_proj":[258720,16,16],"layers.29.mlp.shared_expert.up_proj":[258976,16,16],"layers.29.mlp.shared_expert_gate":[259232,1,16],"layers.29.mlp.shared_expert_gate[0]":[259248,1,2048],"layers.29.mlp.switch_mlp.down_proj":[261296,16,16],"layers.29.mlp.switch_mlp.gate_proj":[261552,16,16],"layers.29.mlp.switch_mlp.up_proj":[261808,16,16],"layers.29.mlp_hyper_connection.hc_norm":[262064,16,16],"layers.29.mlp_hyper_connection.input_mix_weight_down":[262320,16,16],"layers.29.mlp_hyper_connection.input_mix_weight_up":[262576,16,16],"layers.3.attn_hyper_connection.hc_norm":[262832,16,16],"layers.3.attn_hyper_connection.input_mix_weight_down":[263088,16,16],"layers.3.attn_hyper_connection.input_mix_weight_up":[263344,16,16],"layers.3.mlp.gate":[263600,16,16],"layers.3.mlp.gate[0]":[263856,1,2048],"layers.3.mlp.shared_expert.down_proj":[265904,16,16],"layers.3.mlp.shared_expert.gate_proj":[266160,16,16],"layers.3.mlp.shared_expert.up_proj":[266416,16,16],"layers.3.mlp.shared_expert_gate":[266672,1,16],"layers.3.mlp.shared_expert_gate[0]":[266688,1,2048],"layers.3.mlp.switch_mlp.down_proj":[268736,16,16],"layers.3.mlp.switch_mlp.gate_proj":[268992,16,16],"layers.3.mlp.switch_mlp.up_proj":[269248,16,16],"layers.3.mlp_hyper_connection.hc_norm":[269504,16,16],"layers.3.mlp_hyper_connection.input_mix_weight_down":[269760,16,16],"layers.3.mlp_hyper_connection.input_mix_weight_up":[270016,16,16],"layers.3.self_attn.indexer.index_qk_proj":[270272,16,16],"layers.3.self_attn.indexer.k_layernorm":[270528,8,16],"layers.3.self_attn.indexer.q_layernorm":[270656,8,16],"layers.3.self_attn.k_norm":[270784,16,16],"layers.3.self_attn.k_proj":[271040,16,16],"layers.3.self_attn.o_proj":[271296,16,16],"layers.3.self_attn.q_norm":[271552,16,16],"layers.3.self_attn.q_proj":[271808,16,16],"layers.3.self_attn.q_proj[0]":[272064,1,2048],"layers.3.self_attn.v_proj":[274112,16,16],"layers.30.attn_hyper_connection.hc_norm":[274368,16,16],"layers.30.attn_hyper_connection.input_mix_weight_down":[274624,16,16],"layers.30.attn_hyper_connection.input_mix_weight_up":[274880,16,16],"layers.30.linear_attn.A_log":[275136,2,16],"layers.30.linear_attn.conv1d":[275168,16,4],"layers.30.linear_attn.dt_bias":[275232,2,16],"layers.30.linear_attn.in_proj_a":[275264,16,16],"layers.30.linear_attn.in_proj_b":[275520,16,16],"layers.30.linear_attn.in_proj_qkv":[275776,16,16],"layers.30.linear_attn.in_proj_qkv[0]":[276032,1,2048],"layers.30.linear_attn.in_proj_z":[278080,16,16],"layers.30.linear_attn.norm":[278336,8,16],"layers.30.linear_attn.out_proj":[278464,16,16],"layers.30.mlp.gate":[278720,16,16],"layers.30.mlp.gate[0]":[278976,1,2048],"layers.30.mlp.shared_expert.down_proj":[281024,16,16],"layers.30.mlp.shared_expert.gate_proj":[281280,16,16],"layers.30.mlp.shared_expert.up_proj":[281536,16,16],"layers.30.mlp.shared_expert_gate":[281792,1,16],"layers.30.mlp.shared_expert_gate[0]":[281808,1,2048],"layers.30.mlp.switch_mlp.down_proj":[283856,16,16],"layers.30.mlp.switch_mlp.gate_proj":[284112,16,16],"layers.30.mlp.switch_mlp.up_proj":[284368,16,16],"layers.30.mlp_hyper_connection.hc_norm":[284624,16,16],"layers.30.mlp_hyper_connection.input_mix_weight_down":[284880,16,16],"layers.30.mlp_hyper_connection.input_mix_weight_up":[285136,16,16],"layers.31.attn_hyper_connection.hc_norm":[285392,16,16],"layers.31.attn_hyper_connection.input_mix_weight_down":[285648,16,16],"layers.31.attn_hyper_connection.input_mix_weight_up":[285904,16,16],"layers.31.mlp.gate":[286160,16,16],"layers.31.mlp.gate[0]":[286416,1,2048],"layers.31.mlp.shared_expert.down_proj":[288464,16,16],"layers.31.mlp.shared_expert.gate_proj":[288720,16,16],"layers.31.mlp.shared_expert.up_proj":[288976,16,16],"layers.31.mlp.shared_expert_gate":[289232,1,16],"layers.31.mlp.shared_expert_gate[0]":[289248,1,2048],"layers.31.mlp.switch_mlp.down_proj":[291296,16,16],"layers.31.mlp.switch_mlp.gate_proj":[291552,16,16],"layers.31.mlp.switch_mlp.up_proj":[291808,16,16],"layers.31.mlp_hyper_connection.hc_norm":[292064,16,16],"layers.31.mlp_hyper_connection.input_mix_weight_down":[292320,16,16],"layers.31.mlp_hyper_connection.input_mix_weight_up":[292576,16,16],"layers.31.self_attn.indexer.index_qk_proj":[292832,16,16],"layers.31.self_attn.indexer.k_layernorm":[293088,8,16],"layers.31.self_attn.indexer.q_layernorm":[293216,8,16],"layers.31.self_attn.k_norm":[293344,16,16],"layers.31.self_attn.k_proj":[293600,16,16],"layers.31.self_attn.o_proj":[293856,16,16],"layers.31.self_attn.q_norm":[294112,16,16],"layers.31.self_attn.q_proj":[294368,16,16],"layers.31.self_attn.q_proj[0]":[294624,1,2048],"layers.31.self_attn.v_proj":[296672,16,16],"layers.32.attn_hyper_connection.hc_norm":[296928,16,16],"layers.32.attn_hyper_connection.input_mix_weight_down":[297184,16,16],"layers.32.attn_hyper_connection.input_mix_weight_up":[297440,16,16],"layers.32.linear_attn.A_log":[297696,2,16],"layers.32.linear_attn.conv1d":[297728,16,4],"layers.32.linear_attn.dt_bias":[297792,2,16],"layers.32.linear_attn.in_proj_a":[297824,16,16],"layers.32.linear_attn.in_proj_b":[298080,16,16],"layers.32.linear_attn.in_proj_qkv":[298336,16,16],"layers.32.linear_attn.in_proj_qkv[0]":[298592,1,2048],"layers.32.linear_attn.in_proj_z":[300640,16,16],"layers.32.linear_attn.norm":[300896,8,16],"layers.32.linear_attn.out_proj":[301024,16,16],"layers.32.mlp.gate":[301280,16,16],"layers.32.mlp.gate[0]":[301536,1,2048],"layers.32.mlp.shared_expert.down_proj":[303584,16,16],"layers.32.mlp.shared_expert.gate_proj":[303840,16,16],"layers.32.mlp.shared_expert.up_proj":[304096,16,16],"layers.32.mlp.shared_expert_gate":[304352,1,16],"layers.32.mlp.shared_expert_gate[0]":[304368,1,2048],"layers.32.mlp.switch_mlp.down_proj":[306416,16,16],"layers.32.mlp.switch_mlp.gate_proj":[306672,16,16],"layers.32.mlp.switch_mlp.up_proj":[306928,16,16],"layers.32.mlp_hyper_connection.hc_norm":[307184,16,16],"layers.32.mlp_hyper_connection.input_mix_weight_down":[307440,16,16],"layers.32.mlp_hyper_connection.input_mix_weight_up":[307696,16,16],"layers.33.attn_hyper_connection.hc_norm":[307952,16,16],"layers.33.attn_hyper_connection.input_mix_weight_down":[308208,16,16],"layers.33.attn_hyper_connection.input_mix_weight_up":[308464,16,16],"layers.33.linear_attn.A_log":[308720,2,16],"layers.33.linear_attn.conv1d":[308752,16,4],"layers.33.linear_attn.dt_bias":[308816,2,16],"layers.33.linear_attn.in_proj_a":[308848,16,16],"layers.33.linear_attn.in_proj_b":[309104,16,16],"layers.33.linear_attn.in_proj_qkv":[309360,16,16],"layers.33.linear_attn.in_proj_qkv[0]":[309616,1,2048],"layers.33.linear_attn.in_proj_z":[311664,16,16],"layers.33.linear_attn.norm":[311920,8,16],"layers.33.linear_attn.out_proj":[312048,16,16],"layers.33.mlp.gate":[312304,16,16],"layers.33.mlp.gate[0]":[312560,1,2048],"layers.33.mlp.shared_expert.down_proj":[314608,16,16],"layers.33.mlp.shared_expert.gate_proj":[314864,16,16],"layers.33.mlp.shared_expert.up_proj":[315120,16,16],"layers.33.mlp.shared_expert_gate":[315376,1,16],"layers.33.mlp.shared_expert_gate[0]":[315392,1,2048],"layers.33.mlp.switch_mlp.down_proj":[317440,16,16],"layers.33.mlp.switch_mlp.gate_proj":[317696,16,16],"layers.33.mlp.switch_mlp.up_proj":[317952,16,16],"layers.33.mlp_hyper_connection.hc_norm":[318208,16,16],"layers.33.mlp_hyper_connection.input_mix_weight_down":[318464,16,16],"layers.33.mlp_hyper_connection.input_mix_weight_up":[318720,16,16],"layers.34.attn_hyper_connection.hc_norm":[318976,16,16],"layers.34.attn_hyper_connection.input_mix_weight_down":[319232,16,16],"layers.34.attn_hyper_connection.input_mix_weight_up":[319488,16,16],"layers.34.linear_attn.A_log":[319744,2,16],"layers.34.linear_attn.conv1d":[319776,16,4],"layers.34.linear_attn.dt_bias":[319840,2,16],"layers.34.linear_attn.in_proj_a":[319872,16,16],"layers.34.linear_attn.in_proj_b":[320128,16,16],"layers.34.linear_attn.in_proj_qkv":[320384,16,16],"layers.34.linear_attn.in_proj_qkv[0]":[320640,1,2048],"layers.34.linear_attn.in_proj_z":[322688,16,16],"layers.34.linear_attn.norm":[322944,8,16],"layers.34.linear_attn.out_proj":[323072,16,16],"layers.34.mlp.gate":[323328,16,16],"layers.34.mlp.gate[0]":[323584,1,2048],"layers.34.mlp.shared_expert.down_proj":[325632,16,16],"layers.34.mlp.shared_expert.gate_proj":[325888,16,16],"layers.34.mlp.shared_expert.up_proj":[326144,16,16],"layers.34.mlp.shared_expert_gate":[326400,1,16],"layers.34.mlp.shared_expert_gate[0]":[326416,1,2048],"layers.34.mlp.switch_mlp.down_proj":[328464,16,16],"layers.34.mlp.switch_mlp.gate_proj":[328720,16,16],"layers.34.mlp.switch_mlp.up_proj":[328976,16,16],"layers.34.mlp_hyper_connection.hc_norm":[329232,16,16],"layers.34.mlp_hyper_connection.input_mix_weight_down":[329488,16,16],"layers.34.mlp_hyper_connection.input_mix_weight_up":[329744,16,16],"layers.35.attn_hyper_connection.hc_norm":[33e4,16,16],"layers.35.attn_hyper_connection.input_mix_weight_down":[330256,16,16],"layers.35.attn_hyper_connection.input_mix_weight_up":[330512,16,16],"layers.35.mlp.gate":[330768,16,16],"layers.35.mlp.gate[0]":[331024,1,2048],"layers.35.mlp.shared_expert.down_proj":[333072,16,16],"layers.35.mlp.shared_expert.gate_proj":[333328,16,16],"layers.35.mlp.shared_expert.up_proj":[333584,16,16],"layers.35.mlp.shared_expert_gate":[333840,1,16],"layers.35.mlp.shared_expert_gate[0]":[333856,1,2048],"layers.35.mlp.switch_mlp.down_proj":[335904,16,16],"layers.35.mlp.switch_mlp.gate_proj":[336160,16,16],"layers.35.mlp.switch_mlp.up_proj":[336416,16,16],"layers.35.mlp_hyper_connection.hc_norm":[336672,16,16],"layers.35.mlp_hyper_connection.input_mix_weight_down":[336928,16,16],"layers.35.mlp_hyper_connection.input_mix_weight_up":[337184,16,16],"layers.35.self_attn.indexer.index_qk_proj":[337440,16,16],"layers.35.self_attn.indexer.k_layernorm":[337696,8,16],"layers.35.self_attn.indexer.q_layernorm":[337824,8,16],"layers.35.self_attn.k_norm":[337952,16,16],"layers.35.self_attn.k_proj":[338208,16,16],"layers.35.self_attn.o_proj":[338464,16,16],"layers.35.self_attn.q_norm":[338720,16,16],"layers.35.self_attn.q_proj":[338976,16,16],"layers.35.self_attn.q_proj[0]":[339232,1,2048],"layers.35.self_attn.v_proj":[341280,16,16],"layers.36.attn_hyper_connection.hc_norm":[341536,16,16],"layers.36.attn_hyper_connection.input_mix_weight_down":[341792,16,16],"layers.36.attn_hyper_connection.input_mix_weight_up":[342048,16,16],"layers.36.linear_attn.A_log":[342304,2,16],"layers.36.linear_attn.conv1d":[342336,16,4],"layers.36.linear_attn.dt_bias":[342400,2,16],"layers.36.linear_attn.in_proj_a":[342432,16,16],"layers.36.linear_attn.in_proj_b":[342688,16,16],"layers.36.linear_attn.in_proj_qkv":[342944,16,16],"layers.36.linear_attn.in_proj_qkv[0]":[343200,1,2048],"layers.36.linear_attn.in_proj_z":[345248,16,16],"layers.36.linear_attn.norm":[345504,8,16],"layers.36.linear_attn.out_proj":[345632,16,16],"layers.36.mlp.gate":[345888,16,16],"layers.36.mlp.gate[0]":[346144,1,2048],"layers.36.mlp.shared_expert.down_proj":[348192,16,16],"layers.36.mlp.shared_expert.gate_proj":[348448,16,16],"layers.36.mlp.shared_expert.up_proj":[348704,16,16],"layers.36.mlp.shared_expert_gate":[348960,1,16],"layers.36.mlp.shared_expert_gate[0]":[348976,1,2048],"layers.36.mlp.switch_mlp.down_proj":[351024,16,16],"layers.36.mlp.switch_mlp.gate_proj":[351280,16,16],"layers.36.mlp.switch_mlp.up_proj":[351536,16,16],"layers.36.mlp_hyper_connection.hc_norm":[351792,16,16],"layers.36.mlp_hyper_connection.input_mix_weight_down":[352048,16,16],"layers.36.mlp_hyper_connection.input_mix_weight_up":[352304,16,16],"layers.37.attn_hyper_connection.hc_norm":[352560,16,16],"layers.37.attn_hyper_connection.input_mix_weight_down":[352816,16,16],"layers.37.attn_hyper_connection.input_mix_weight_up":[353072,16,16],"layers.37.linear_attn.A_log":[353328,2,16],"layers.37.linear_attn.conv1d":[353360,16,4],"layers.37.linear_attn.dt_bias":[353424,2,16],"layers.37.linear_attn.in_proj_a":[353456,16,16],"layers.37.linear_attn.in_proj_b":[353712,16,16],"layers.37.linear_attn.in_proj_qkv":[353968,16,16],"layers.37.linear_attn.in_proj_qkv[0]":[354224,1,2048],"layers.37.linear_attn.in_proj_z":[356272,16,16],"layers.37.linear_attn.norm":[356528,8,16],"layers.37.linear_attn.out_proj":[356656,16,16],"layers.37.mlp.gate":[356912,16,16],"layers.37.mlp.gate[0]":[357168,1,2048],"layers.37.mlp.shared_expert.down_proj":[359216,16,16],"layers.37.mlp.shared_expert.gate_proj":[359472,16,16],"layers.37.mlp.shared_expert.up_proj":[359728,16,16],"layers.37.mlp.shared_expert_gate":[359984,1,16],"layers.37.mlp.shared_expert_gate[0]":[36e4,1,2048],"layers.37.mlp.switch_mlp.down_proj":[362048,16,16],"layers.37.mlp.switch_mlp.gate_proj":[362304,16,16],"layers.37.mlp.switch_mlp.up_proj":[362560,16,16],"layers.37.mlp_hyper_connection.hc_norm":[362816,16,16],"layers.37.mlp_hyper_connection.input_mix_weight_down":[363072,16,16],"layers.37.mlp_hyper_connection.input_mix_weight_up":[363328,16,16],"layers.38.attn_hyper_connection.hc_norm":[363584,16,16],"layers.38.attn_hyper_connection.input_mix_weight_down":[363840,16,16],"layers.38.attn_hyper_connection.input_mix_weight_up":[364096,16,16],"layers.38.linear_attn.A_log":[364352,2,16],"layers.38.linear_attn.conv1d":[364384,16,4],"layers.38.linear_attn.dt_bias":[364448,2,16],"layers.38.linear_attn.in_proj_a":[364480,16,16],"layers.38.linear_attn.in_proj_b":[364736,16,16],"layers.38.linear_attn.in_proj_qkv":[364992,16,16],"layers.38.linear_attn.in_proj_qkv[0]":[365248,1,2048],"layers.38.linear_attn.in_proj_z":[367296,16,16],"layers.38.linear_attn.norm":[367552,8,16],"layers.38.linear_attn.out_proj":[367680,16,16],"layers.38.mlp.gate":[367936,16,16],"layers.38.mlp.gate[0]":[368192,1,2048],"layers.38.mlp.shared_expert.down_proj":[370240,16,16],"layers.38.mlp.shared_expert.gate_proj":[370496,16,16],"layers.38.mlp.shared_expert.up_proj":[370752,16,16],"layers.38.mlp.shared_expert_gate":[371008,1,16],"layers.38.mlp.shared_expert_gate[0]":[371024,1,2048],"layers.38.mlp.switch_mlp.down_proj":[373072,16,16],"layers.38.mlp.switch_mlp.gate_proj":[373328,16,16],"layers.38.mlp.switch_mlp.up_proj":[373584,16,16],"layers.38.mlp_hyper_connection.hc_norm":[373840,16,16],"layers.38.mlp_hyper_connection.input_mix_weight_down":[374096,16,16],"layers.38.mlp_hyper_connection.input_mix_weight_up":[374352,16,16],"layers.39.attn_hyper_connection.hc_norm":[374608,16,16],"layers.39.attn_hyper_connection.input_mix_weight_down":[374864,16,16],"layers.39.attn_hyper_connection.input_mix_weight_up":[375120,16,16],"layers.39.mlp.gate":[375376,16,16],"layers.39.mlp.gate[0]":[375632,1,2048],"layers.39.mlp.shared_expert.down_proj":[377680,16,16],"layers.39.mlp.shared_expert.gate_proj":[377936,16,16],"layers.39.mlp.shared_expert.up_proj":[378192,16,16],"layers.39.mlp.shared_expert_gate":[378448,1,16],"layers.39.mlp.shared_expert_gate[0]":[378464,1,2048],"layers.39.mlp.switch_mlp.down_proj":[380512,16,16],"layers.39.mlp.switch_mlp.gate_proj":[380768,16,16],"layers.39.mlp.switch_mlp.up_proj":[381024,16,16],"layers.39.mlp_hyper_connection.hc_norm":[381280,16,16],"layers.39.mlp_hyper_connection.input_mix_weight_down":[381536,16,16],"layers.39.mlp_hyper_connection.input_mix_weight_up":[381792,16,16],"layers.39.self_attn.indexer.index_qk_proj":[382048,16,16],"layers.39.self_attn.indexer.k_layernorm":[382304,8,16],"layers.39.self_attn.indexer.q_layernorm":[382432,8,16],"layers.39.self_attn.k_norm":[382560,16,16],"layers.39.self_attn.k_proj":[382816,16,16],"layers.39.self_attn.o_proj":[383072,16,16],"layers.39.self_attn.q_norm":[383328,16,16],"layers.39.self_attn.q_proj":[383584,16,16],"layers.39.self_attn.q_proj[0]":[383840,1,2048],"layers.39.self_attn.v_proj":[385888,16,16],"layers.4.attn_hyper_connection.hc_norm":[386144,16,16],"layers.4.attn_hyper_connection.input_mix_weight_down":[386400,16,16],"layers.4.attn_hyper_connection.input_mix_weight_up":[386656,16,16],"layers.4.linear_attn.A_log":[386912,2,16],"layers.4.linear_attn.conv1d":[386944,16,4],"layers.4.linear_attn.dt_bias":[387008,2,16],"layers.4.linear_attn.in_proj_a":[387040,16,16],"layers.4.linear_attn.in_proj_b":[387296,16,16],"layers.4.linear_attn.in_proj_qkv":[387552,16,16],"layers.4.linear_attn.in_proj_qkv[0]":[387808,1,2048],"layers.4.linear_attn.in_proj_z":[389856,16,16],"layers.4.linear_attn.norm":[390112,8,16],"layers.4.linear_attn.out_proj":[390240,16,16],"layers.4.mlp.gate":[390496,16,16],"layers.4.mlp.gate[0]":[390752,1,2048],"layers.4.mlp.shared_expert.down_proj":[392800,16,16],"layers.4.mlp.shared_expert.gate_proj":[393056,16,16],"layers.4.mlp.shared_expert.up_proj":[393312,16,16],"layers.4.mlp.shared_expert_gate":[393568,1,16],"layers.4.mlp.shared_expert_gate[0]":[393584,1,2048],"layers.4.mlp.switch_mlp.down_proj":[395632,16,16],"layers.4.mlp.switch_mlp.gate_proj":[395888,16,16],"layers.4.mlp.switch_mlp.up_proj":[396144,16,16],"layers.4.mlp_hyper_connection.hc_norm":[396400,16,16],"layers.4.mlp_hyper_connection.input_mix_weight_down":[396656,16,16],"layers.4.mlp_hyper_connection.input_mix_weight_up":[396912,16,16],"layers.5.attn_hyper_connection.hc_norm":[397168,16,16],"layers.5.attn_hyper_connection.input_mix_weight_down":[397424,16,16],"layers.5.attn_hyper_connection.input_mix_weight_up":[397680,16,16],"layers.5.linear_attn.A_log":[397936,2,16],"layers.5.linear_attn.conv1d":[397968,16,4],"layers.5.linear_attn.dt_bias":[398032,2,16],"layers.5.linear_attn.in_proj_a":[398064,16,16],"layers.5.linear_attn.in_proj_b":[398320,16,16],"layers.5.linear_attn.in_proj_qkv":[398576,16,16],"layers.5.linear_attn.in_proj_qkv[0]":[398832,1,2048],"layers.5.linear_attn.in_proj_z":[400880,16,16],"layers.5.linear_attn.norm":[401136,8,16],"layers.5.linear_attn.out_proj":[401264,16,16],"layers.5.mlp.gate":[401520,16,16],"layers.5.mlp.gate[0]":[401776,1,2048],"layers.5.mlp.shared_expert.down_proj":[403824,16,16],"layers.5.mlp.shared_expert.gate_proj":[404080,16,16],"layers.5.mlp.shared_expert.up_proj":[404336,16,16],"layers.5.mlp.shared_expert_gate":[404592,1,16],"layers.5.mlp.shared_expert_gate[0]":[404608,1,2048],"layers.5.mlp.switch_mlp.down_proj":[406656,16,16],"layers.5.mlp.switch_mlp.gate_proj":[406912,16,16],"layers.5.mlp.switch_mlp.up_proj":[407168,16,16],"layers.5.mlp_hyper_connection.hc_norm":[407424,16,16],"layers.5.mlp_hyper_connection.input_mix_weight_down":[407680,16,16],"layers.5.mlp_hyper_connection.input_mix_weight_up":[407936,16,16],"layers.6.attn_hyper_connection.hc_norm":[408192,16,16],"layers.6.attn_hyper_connection.input_mix_weight_down":[408448,16,16],"layers.6.attn_hyper_connection.input_mix_weight_up":[408704,16,16],"layers.6.linear_attn.A_log":[408960,2,16],"layers.6.linear_attn.conv1d":[408992,16,4],"layers.6.linear_attn.dt_bias":[409056,2,16],"layers.6.linear_attn.in_proj_a":[409088,16,16],"layers.6.linear_attn.in_proj_b":[409344,16,16],"layers.6.linear_attn.in_proj_qkv":[409600,16,16],"layers.6.linear_attn.in_proj_qkv[0]":[409856,1,2048],"layers.6.linear_attn.in_proj_z":[411904,16,16],"layers.6.linear_attn.norm":[412160,8,16],"layers.6.linear_attn.out_proj":[412288,16,16],"layers.6.mlp.gate":[412544,16,16],"layers.6.mlp.gate[0]":[412800,1,2048],"layers.6.mlp.shared_expert.down_proj":[414848,16,16],"layers.6.mlp.shared_expert.gate_proj":[415104,16,16],"layers.6.mlp.shared_expert.up_proj":[415360,16,16],"layers.6.mlp.shared_expert_gate":[415616,1,16],"layers.6.mlp.shared_expert_gate[0]":[415632,1,2048],"layers.6.mlp.switch_mlp.down_proj":[417680,16,16],"layers.6.mlp.switch_mlp.gate_proj":[417936,16,16],"layers.6.mlp.switch_mlp.up_proj":[418192,16,16],"layers.6.mlp_hyper_connection.hc_norm":[418448,16,16],"layers.6.mlp_hyper_connection.input_mix_weight_down":[418704,16,16],"layers.6.mlp_hyper_connection.input_mix_weight_up":[418960,16,16],"layers.7.attn_hyper_connection.hc_norm":[419216,16,16],"layers.7.attn_hyper_connection.input_mix_weight_down":[419472,16,16],"layers.7.attn_hyper_connection.input_mix_weight_up":[419728,16,16],"layers.7.mlp.gate":[419984,16,16],"layers.7.mlp.gate[0]":[420240,1,2048],"layers.7.mlp.shared_expert.down_proj":[422288,16,16],"layers.7.mlp.shared_expert.gate_proj":[422544,16,16],"layers.7.mlp.shared_expert.up_proj":[422800,16,16],"layers.7.mlp.shared_expert_gate":[423056,1,16],"layers.7.mlp.shared_expert_gate[0]":[423072,1,2048],"layers.7.mlp.switch_mlp.down_proj":[425120,16,16],"layers.7.mlp.switch_mlp.gate_proj":[425376,16,16],"layers.7.mlp.switch_mlp.up_proj":[425632,16,16],"layers.7.mlp_hyper_connection.hc_norm":[425888,16,16],"layers.7.mlp_hyper_connection.input_mix_weight_down":[426144,16,16],"layers.7.mlp_hyper_connection.input_mix_weight_up":[426400,16,16],"layers.7.self_attn.indexer.index_qk_proj":[426656,16,16],"layers.7.self_attn.indexer.k_layernorm":[426912,8,16],"layers.7.self_attn.indexer.q_layernorm":[427040,8,16],"layers.7.self_attn.k_norm":[427168,16,16],"layers.7.self_attn.k_proj":[427424,16,16],"layers.7.self_attn.o_proj":[427680,16,16],"layers.7.self_attn.q_norm":[427936,16,16],"layers.7.self_attn.q_proj":[428192,16,16],"layers.7.self_attn.q_proj[0]":[428448,1,2048],"layers.7.self_attn.v_proj":[430496,16,16],"layers.8.attn_hyper_connection.hc_norm":[430752,16,16],"layers.8.attn_hyper_connection.input_mix_weight_down":[431008,16,16],"layers.8.attn_hyper_connection.input_mix_weight_up":[431264,16,16],"layers.8.linear_attn.A_log":[431520,2,16],"layers.8.linear_attn.conv1d":[431552,16,4],"layers.8.linear_attn.dt_bias":[431616,2,16],"layers.8.linear_attn.in_proj_a":[431648,16,16],"layers.8.linear_attn.in_proj_b":[431904,16,16],"layers.8.linear_attn.in_proj_qkv":[432160,16,16],"layers.8.linear_attn.in_proj_qkv[0]":[432416,1,2048],"layers.8.linear_attn.in_proj_z":[434464,16,16],"layers.8.linear_attn.norm":[434720,8,16],"layers.8.linear_attn.out_proj":[434848,16,16],"layers.8.mlp.gate":[435104,16,16],"layers.8.mlp.gate[0]":[435360,1,2048],"layers.8.mlp.shared_expert.down_proj":[437408,16,16],"layers.8.mlp.shared_expert.gate_proj":[437664,16,16],"layers.8.mlp.shared_expert.up_proj":[437920,16,16],"layers.8.mlp.shared_expert_gate":[438176,1,16],"layers.8.mlp.shared_expert_gate[0]":[438192,1,2048],"layers.8.mlp.switch_mlp.down_proj":[440240,16,16],"layers.8.mlp.switch_mlp.gate_proj":[440496,16,16],"layers.8.mlp.switch_mlp.up_proj":[440752,16,16],"layers.8.mlp_hyper_connection.hc_norm":[441008,16,16],"layers.8.mlp_hyper_connection.input_mix_weight_down":[441264,16,16],"layers.8.mlp_hyper_connection.input_mix_weight_up":[441520,16,16],"layers.9.attn_hyper_connection.hc_norm":[441776,16,16],"layers.9.attn_hyper_connection.input_mix_weight_down":[442032,16,16],"layers.9.attn_hyper_connection.input_mix_weight_up":[442288,16,16],"layers.9.linear_attn.A_log":[442544,2,16],"layers.9.linear_attn.conv1d":[442576,16,4],"layers.9.linear_attn.dt_bias":[442640,2,16],"layers.9.linear_attn.in_proj_a":[442672,16,16],"layers.9.linear_attn.in_proj_b":[442928,16,16],"layers.9.linear_attn.in_proj_qkv":[443184,16,16],"layers.9.linear_attn.in_proj_qkv[0]":[443440,1,2048],"layers.9.linear_attn.in_proj_z":[445488,16,16],"layers.9.linear_attn.norm":[445744,8,16],"layers.9.linear_attn.out_proj":[445872,16,16],"layers.9.mlp.gate":[446128,16,16],"layers.9.mlp.gate[0]":[446384,1,2048],"layers.9.mlp.shared_expert.down_proj":[448432,16,16],"layers.9.mlp.shared_expert.gate_proj":[448688,16,16],"layers.9.mlp.shared_expert.up_proj":[448944,16,16],"layers.9.mlp.shared_expert_gate":[449200,1,16],"layers.9.mlp.shared_expert_gate[0]":[449216,1,2048],"layers.9.mlp.switch_mlp.down_proj":[451264,16,16],"layers.9.mlp.switch_mlp.gate_proj":[451520,16,16],"layers.9.mlp.switch_mlp.up_proj":[451776,16,16],"layers.9.mlp_hyper_connection.hc_norm":[452032,16,16],"layers.9.mlp_hyper_connection.input_mix_weight_down":[452288,16,16],"layers.9.mlp_hyper_connection.input_mix_weight_up":[452544,16,16]};var di=cl.text_config;var Us=di.hidden_size,Pe=di.num_hidden_layers,Ki=di.vocab_size,gf=di.num_experts,xf=di.num_experts_per_tok,Np=di.moe_intermediate_size;var jt=i=>di.layer_types[i-1]==="full_attention",_f=i=>jt(i)?"Sparse attention":"Gated DeltaNet",hl=i=>i.toLocaleString("en-US"),yf=(i,e=2)=>{for(let[t,n]of[[1e9,"B"],[1e6,"M"],[1e3,"K"]])if(Math.abs(i)>=t)return+(i/t).toFixed(e)+n;return String(i)};var Ft=i=>String(i).padStart(2,"0"),Ln=i=>i>0&&i<.001?"<0.1%":i<1&&i>.9995?">99.9%":(i*100).toFixed(1)+"%",pn=i=>i.replaceAll(`
`,"\u21B5").trim()||"\u2423";var ze=(i,e,t)=>Math.max(e,Math.min(t,i)),fl=new Map;function Up(i){if(!fl.has(i)){let e=document.getElementById("bin-"+i).textContent,t=Uint8Array.fromBase64?Uint8Array.fromBase64(e):Fp(e);fl.set(i,Op(t))}return fl.get(i)}function Fp(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Op(i){let e=pf(i),t=new Uint8Array(e.length);for(let n=0;n<t.length/2;n++)t[2*n]=e[n],t[2*n+1]=e[n+t.length/2];return Bp(t)}function Bp(i){let e=new Uint16Array(i.buffer,i.byteOffset,i.byteLength/2),t=new Float32Array(e.length),n=new Float32Array(65536);for(let r=0;r<n.length;++r){let s=r>>10&31,a=r&1023,o=s?s===31?a?NaN:1/0:(1+a/1024)*2**(s-15):a*2**-24;n[r]=r&32768?-o:o}for(let r=0;r<e.length;++r)t[r]=n[e[r]];return t}function vf(i,e){let t=e===xf?0:24*(e+1),n=r=>i.samples.subarray(t+r,t+r+8);return{gate:n(0),up:n(8),down:n(16)}}function Sf(i,e,t=Up("crops")){let n=ul[i]??ul["layers."+(e-1)+"."+i];if(!n)return null;let[r,s,a]=n;return{rows:s,cols:a,values:t.subarray(r,r+s*a)}}var kp=2*Pe+2,W1=kp-1;var zp=i=>i.reduce((e,t)=>e*t,1),Hp=i=>i.reduce((e,t)=>e+t,0),Qt=(i,e="")=>Hp(Object.entries(mf[i]).map(([t,n])=>t.startsWith(e)?zp(n):0)),q1=(()=>{let i=Us*Np*3,e=Pe*gf*i,t=Pe*(i+Us),n=Pe*gf*Us,r=di.layer_types.filter(y=>y==="linear_attention").length,s=Qt("delta")*r,a=Qt("sparse")*(Pe-r),o=(Qt("common")-Qt("common","mlp."))*Pe+Qt("bookends","hyper_"),c=Us*Ki*2,l=e+t+n+s+a+o+c,u=Qt("ple","ple.ple_embedding"),f=Qt("ple"),h=Qt("vision")+(cl.vision_config.depth-1)*Qt("vision","blocks.*"),d=l+f+h,g=Pe*xf*i;return{expert:i,routed:e,routedUsed:g,shared:t,routers:n,delta:s,sparse:a,mixers:o,tokens:c,core:l,tables:u,ple:f,vision:h,total:d,linearLayers:r}})();var et=(i,e,t)=>i+(e-i)*t,Br=i=>i*i*(3-2*i),In=(i,e,t)=>Br(ze((i-e)/(t-e),0,1)),Yt=.68,dl=-10.3,wf=10.3,Fs=i=>.136*i+Math.floor(i/4)*.092;function Gp(i,e=0){let t=i-1,n=Pe-i,r=1.96+(i===2?1.64:0),s=1.96,a=dl-r-(t?Fs(t-1)+.89:0),o=wf+s+(n?Fs(n-1)+.89:0),c=-(a+o)*.5*(1-e),l=et(.94,1,e);return{x:f=>(f+c)*l*Yt,horizontal:l,shift:c,before:t,after:n,left:a,right:o,firstGap:r,endGap:s}}function Vp(i){let{x:e,y:t,z:n,w:r,h:s,d:a}=i;return{x:e,y:t,z:n,w:r,h:s,d:a,opacity:1}}function Di(i){for(let e of i.nodes)e.pose=Vp(e);for(let e of i.cables){e.pose={a:[...e.a],b:[...e.b],c:[...e.c],d:[...e.d],gain:1};let t=e.d[0]-e.a[0];e.startT=(e.b[0]-e.a[0])/t,e.endT=(e.c[0]-e.d[0])/t}for(let e of i.dots)e.pose={p:[...e.p],gain:1};return i.byId=new Map(i.nodes.map(e=>[e.id,e])),i.revision=0,i}function Or(i,e,t,n){n[0]=t.x+(i[0]-e.x)*t.w/e.w,n[1]=t.y+(i[1]-e.y)*t.h/e.h,n[2]=t.z+(i[2]-e.z)*t.d/e.d}function Mf(i,e,t,n,r=1){let s=i.mode==="model";for(let a of i.cables){let{source:o,target:c,pose:l}=a,{a:u,b:f,c:h,d}=l,g=o.exit||o.pose;Or(a.a,o,g,u),Or(a.b,o,g,f),Or(a.c,c,c.pose,h),Or(a.d,c,c.pose,d);let y=d[0]-u[0];f[0]=u[0]+a.startT*y,h[0]=d[0]+a.endT*y;let m=o===e||c===e,p=o.layer&&c.layer&&c.layer%4!==1;l.gain=s?r*et(1,m?p?3.8:.59:.19,t):n}for(let a of i.dots){let o=a.side===1&&a.owner.exit||a.owner.pose;Or(a.p,a.owner,o,a.pose.p),a.pose.gain=s?r*et(1,a.owner===e?.48:a.id?.52:.27,t):n}i.revision++}function bf(i,e,t,n,r){let s=i.byId.get("layer-"+t),a=Gp(t,r),{x:o,firstGap:c,endGap:l,left:u,right:f,horizontal:h}=a,d=In(n,.035,.59),g=1-r*In(n,.27,.94),y=1+r*.23,m=Yt*et(1.14,1,r),p=Yt*et(1.06,1,r);for(let _ of i.nodes){let b=_.pose;_.exit=null;let w,A=0,T=0,x,M,N,R,P=_===s;if(P)w=dl,x=4.55*m,M=1.7*p,N=.07*h*Yt,R=1-In(n,.04,.48);else if(_.layer){let D=Math.abs(_.layer-t)-1,z=Math.min(1,D/28);w=_.layer<t?dl-c-Fs(D):wf+l+Fs(D),x=(_.dense?3.48:3.25)*(1-.38*z)*Yt,M=(_.dense?1.02:.88)*(1-.3*z)*Yt,N=.039*Yt,R=(_.dense?.79:.71)*(1-.38*z)*g}else{let D=_.x<0;w=D?u:f,_.cover||(w+=D?-.92:.92),x=_.h*.43*Yt,M=_.d*.35*Yt,N=_.w*.49*Yt,R=.65*g}P||(w*=y),b.x=et(_.x,o(w),n),b.y=et(_.y,A,n),b.z=et(_.z,T,n),b.h=et(_.h,x,n),b.d=et(_.d,M,n),b.w=et(_.w,N,n),b.opacity=P?R:et(1,R,n)}if(e){for(let _ of e.nodes){let b=_.pose,w=_.expert!=null?In(n,0,.93):n;b.x=et(s.x,o(_.x),n),b.y=_.y*et(.68,m,w),b.z=_.z*et(.66,p,w);let A=_.id==="mix"||_.id==="collect";b.h=et(A?s.h:_.h*.68,_.h*m,n),b.d=et(A?s.d:_.d*.69,_.d*p,n),b.w=et(A?s.w:.015,_.w*h*Yt,n),b.opacity=d}s.exit=e.byId.get("collect").pose,Mf(e,null,n,In(n,.09,.74)),e.visible=n>.004}return Mf(i,s,n,1,g),i.visible=g>.002||n<.999,i.focus=s,a}function Af(i,e,t,n,r=3){let s=null,a=1/0;for(let{layer:o,pose:c,id:l}of i){if(!o||c.opacity<.04)continue;let{x:u,y:f,z:h,h:d,d:g}=c,y=e(u,f,h),m=e(u,f,h+g*.5),p=e(u,f+d*.5,h),_=m.x-y.x,b=y.y-p.y,w=t-y.x;if(Math.abs(w)>Math.abs(_)+r)continue;let A=Math.abs(_)>.01?ze(w/_,-1,1):0,T=y.y+A*(m.y-y.y);if(Math.abs(n-T)>Math.abs(b)+r)continue;let x=Math.abs(w);x<a&&(a=x,s=l)}return s}function Tf(i,e,t,n){let r=i<630,s=i-(r?40:80),a=e-(r?50:78),o=Math.max(8,Math.min(s/22.05,a/9.06)),c=Math.max(8,Math.min(s/22.05,a/9.95)),l=Math.max(6,Math.min((i-(r?22:45))/30.2,a/11.15));return et(o,et(l,c,n)/Yt,t)}var $n=i=>(1.5-i)*1.44,Os=i=>i.id==="token"||i.id==="next";function pl(i,e){let t=new Map,n=[],r=0;for(let s of i.cables){if(s.lookup){for(let{slot:l,color:u}of e){let f=$n(l),h={...s,slot:l,from:u,to:u,a:[...s.a],b:[...s.b],c:[...s.c],d:[...s.d]};Os(h.source)?h.a[1]=h.b[1]=f:h.c[1]=h.d[1]=f,n.push(h)}continue}let{slot:a,color:o}=e[r++%e.length],c={...s,slot:a,from:o,to:o};for(let[l,u,f]of[[c.source,"a","b"],[c.target,"d","c"]]){let h=c[u]=[...s[u]],d=c[f]=[...s[f]];if(i.mode==="model"||Os(l)||l.h>=4&&l.id!=="router"){let g=$n(a)*(Os(l)?1:Math.min(1,l.h/5))-.74*(h[1]-l.y);h[1]+=g,d[1]+=g}t.set(s[u],{p:h,color:o})}n.push(c)}i.cables=n,i.dots=i.dots.flatMap(s=>Os(s.owner)&&!s.side?e.map(({slot:a,color:o})=>({...s,slot:a,color:o,p:[s.p[0],s.p[1]+$n(a),s.p[2]]})):[{...s,...t.get(s.p)}])}function Bs(i,e){i.release?i.release(e):i.resources.delete(e)}function Ef(i){let e=i.model,t={cables:e.cables,dots:e.dots},n="",r=[];return{set(s){let a=s.map(o=>o.slot).join(",");if(n!==a){n=a,i.el.classList.toggle("multi",!!n),Bs(i.renderer,e),Object.assign(e,t),n&&pl(e,s),Di(e),i.renderer.load(e,i.detail),i.pass=null,i.invalidateLayout();for(let o of r)o.remove();r=s.flatMap(({slot:o,color:c})=>["token","next"].map(l=>{let u=document.createElement("span");return u.className="team-word",u.style.color=c,u.node=e.byId.get(l),u.slot=o,i.el.append(u),u}))}s.forEach(({frame:o},c)=>{r[2*c].textContent=pn(o.text).slice(0,10),r[2*c+1].textContent=o.predicted<0?"\u2026":pn(o.prediction??"").slice(0,10)})},position(){for(let s of r){let{x:a,y:o,z:c}=s.node.pose,l=i.screen(a,o+$n(s.slot),c);s.style.transform="translate("+l.x+"px,"+(l.y+10)+"px) translateX(-50%)"}}}}function Cf(i,e,t){let n=new Map;for(let r of i.plates){if(r.expert==null||r.expert===8)continue;let s=r.expert,a=r.x-t-(s<4?5.7:7.69);n.set(r,e.map(({slot:o,color:c})=>({...r,slot:o,color:c,x:t+4.47+s%4*1.46+a*.61,y:$n(o)+(s<4?.4:-.28),z:0,h:.49,d:.78})))}for(let r of["plates","nodes"])i[r]=i[r].flatMap(s=>n.get(s)??[s]);for(let r of i.cables)for(let[s,a,o]of[["source","a","b"],["target","d","c"]]){let c=r[s];if(!n.has(c))continue;let l=r[s]=n.get(c).find(u=>u.slot===r.slot);for(let u of[a,o]){let f=r[u];f[0]+=l.x-c.x,f[1]=l.y+(f[1]-c.y)*l.h/c.h,f[2]=l.z+(f[2]-c.z)*l.d/c.d}}}var pi={mint:"#46f5de",cyan:"#35d9ff",blue:"#508eff",indigo:"#8174ff",violet:"#b17aff",pink:"#e292ff",gold:"#ffc36b",amber:"#ff9e54"},{mint:ks,cyan:zs,blue:Wp,indigo:Rf,violet:ml,pink:Pf,gold:kr,amber:Q1}=pi;function Kn(i){let e=parseInt(i.slice(1),16);return[e>>16,e>>8&255,e&255].map(t=>t/255)}function Lf(i,e,t){let n=Kn(i),r=Kn(e);return"#"+n.map((s,a)=>Math.round(255*(s+t*(r[a]-s))).toString(16).padStart(2,"0")).join("")}function qp(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}var gl={delta:{name:"Gated DeltaNet",from:zs,to:"#5b82ff"},sparse:{name:"Sparse attention",from:"#c984ff",to:"#ff86cf"}};function Xp(i){let{from:e,to:t}=gl[jt(i)?"sparse":"delta"];return Lf(e,t,Math.floor((i-1)/4)/9)}function zr(i,e=1){let t=qp(3495),n=(p,_)=>p+(_-p)*t(),r=[],s=[],a=[],o=[],c=[];function l(p,_,b,w,A,T,x,M={}){let N={id:p,x:_,y:b,z:w,h:A,d:T,color:x,w:.07,cols:20,rows:36,opacity:1,...M};return r.push(N),c.push(N),N}function u(p,_,b,w,A={}){a.push({target:p,title:_,subtitle:b,side:w,color:p.color,...A})}function f(p,_,b,w,A=1,T=null,x=0){o.push({owner:p,p:_,color:b,radius:w,intensity:A,id:T,side:x})}function h(p,_,b,w){return[p.x+_*p.w*.45,p.y+b*p.h,p.z+w*p.d]}function d(p,_,b,w,A,T,x,M,N,R,P,D,z=!0){s.push({source:p,target:_,a:b,b:w,c:A,d:T,from:x,to:M,alpha:N,speed:R,phase:t(),t0:P,t1:D,spark:z})}function g(p,_,b,w={}){let{alpha:A=.23,spread:T=.22,cross:x=.4,from:M=p.color,to:N=_.color,t0:R=p.t,t1:P=_.t,hot:D=.17,spark:z=.37,direct:L=!1}=w,H=_.x-p.x;for(let q=0;q<b;q++){let G=n(-.49,.49),te=n(-.49,.49),V=n(-1,1)*T,K=n(-1,1)*T,ee=t()<x?n(-.49,.49):G,_e=t()<x?n(-.49,.49):te,be=h(p,1,G,te),j=h(_,-1,ee,_e),oe=L?.33:n(.28,.62),ye=[be[0]+oe*H,be[1]+V,be[2]+K],Ae=[j[0]-oe*H,j[1]+V,j[2]+K],de=t()<D,Ie=A*(de?n(1.3,2.6):n(.18,.88));d(p,_,be,ye,Ae,j,M,N,Ie,n(.16,.38),R,P,t()<z),de&&(f(p,be,M,n(1,2.55),.9,null,1),f(_,j,N,n(1,2.55),.9,null,-1))}}function y(p,_,b,w,A,T){for(let x=0;x<w;x++){let M=(x-(w-1)/2)*.28,N=b*T,R=h(p,1,b*.43,0),P=h(_,-1,b*.43,0);R[2]+=M,P[2]+=M;let D=(_.x-p.x)*.21;d(p,_,R,[p.x+D,N,M],[_.x-D,N,M],P,A,_.color,.34,.11+x*.03,p.t,_.t)}}function m(p,_,b,w){let A={id:p,x:_,y:0,z:0,d:.22,h:.25,w:.03,color:b,t:w};c.push(A),f(A,[_,0,0],b,44,.36),f(A,[_,0,0],b,18,.55),f(A,[_,0,0],b,9.2,1.7,p),f(A,[_,0,0],"#ffffff",5.2,1.5);for(let T=0;T<52;T++){let x=n(.1,.55),M=t()*Math.PI*2;f(A,[_+n(-.16,.16),x*Math.cos(M),x*Math.sin(M)],b,n(.6,1.9),n(.24,.86))}return A}if(i==="model"){let p=m("token",-11.3,ks,-.05),_=l("embed",-8.35,0,0,4.65,2.62,ks,{w:.18,cols:32,rows:64,t:.02,src:"embed",cover:!0}),b=l("output",8.35,0,0,4.65,2.62,kr,{w:.18,cols:32,rows:64,t:.98,src:"output",cover:!0}),w=m("next",11.3,kr,1.05),A=[];for(let x=0;x<Pe;x++){let M=Math.floor(x/4),N=x%4,R=(M-4.5)*1.035+(N-1.5)*.142,P=jt(x+1),D=Xp(x+1),z=l("layer-"+(x+1),R,0,0,P?5.92:5.76,P?2.54:2.39,D,{cols:32,rows:64,w:.035,opacity:P?.97:.58,layer:x+1,t:.08+x/(Pe-1)*.84,dense:P,src:"layer"});A.push(z)}g(p,_,152,{alpha:.27,spread:.28,cross:.9}),g(_,A[0],262,{alpha:.21,from:ks,to:zs,spread:.46,cross:.62});for(let x=0;x<Pe-1;x++){let M=x%4===3;g(A[x],A[x+1],M?100:15,{alpha:M?.22:.11,cross:M?.19:.05,direct:!0,spread:M?.14:.02,hot:.16,spark:M?.16:.06})}g(A[Pe-1],b,262,{alpha:.23,from:Pf,to:kr,spread:.44,cross:.62}),g(b,w,152,{alpha:.27,spread:.28,cross:.9}),u(p,"Input","",-1,{token:"input",length:40}),u(_,"Embedding","",1,{length:40}),u(A[17],"Decoder","\xD7 40",1,{length:43,color:"#a999ff",id:"stack",x:0}),u(b,"LM head","",1,{length:42});let T=A.filter(x=>!x.dense).length;u(A[9],gl.delta.name,"\xD7 "+T,-1,{length:34}),u(A[31],gl.sparse.name,"\xD7 "+(Pe-T),-1,{length:34}),u(w,"Next token","",-1,{token:"output",length:40})}else{let p=jt(e),_=l("mix",-10.3,0,0,4.55,1.7,ks,{t:0,src:"attn_hyper_connection.input_mix_weight_down"});if(e===2){let D=l("ple",-12.13,2.05,-.16,1.77,1.54,"#8affb5",{t:-.09,src:"ple",cols:16,rows:16});g(D,_,56,{alpha:.31,spread:.23}),u(D,"N-grams","",1,{length:35})}let b=[],w=p?["q_proj","k_proj","v_proj"]:["in_proj_qkv","in_proj_a","in_proj_b","in_proj_z"],A=p?[2.23,0,-2.23]:[2.23,.55,-.55,-2.23];for(let[D,z]of w.entries()){let L=!p&&(D===1||D===2),H=l("projection-"+D,-7.26,A[D],0,L?.76:1.64,2.2,zs,{rows:L?7:14,t:.17,src:(p?"self_attn.":"linear_attn.")+z});b.push(H),g(_,H,L?34:62,{spread:.22,alpha:.25})}let T=l("memory",-4.15,0,0,5.5,2.13,Wp,{t:.32,src:"attention"}),x=l("attnOut",-2.02,0,0,4.9,1.86,Rf,{t:.41,src:p?"self_attn.o_proj":"linear_attn.out_proj"});b.forEach((D,z)=>g(D,z===3?x:T,D.h<1?31:55,{alpha:.26})),g(T,x,130,{cross:.29,alpha:.22});let M=l("moeMix",.33,0,0,4.92,1.7,Rf,{t:.51,src:"moe"}),N=l("router",2.75,0,0,4.5,2.98,ml,{t:.64,src:"router",rows:16,cols:16});g(x,M,98,{alpha:.3,cross:.52}),g(M,N,98,{alpha:.25,cross:.42});let R=l("collect",10.3,0,0,4.7,1.9,kr,{t:1,src:"outputMix"}),P=[];for(let D=0;D<9;D++){let z=D===8?6.67:D<4?5.7:7.69,L=D===8?-3.31:(1.87-D%4)*1.55,H=D===8?0:D<4?.38:-.38,q=D===8?kr:Lf(ml,Pf,D/7),G=D===8?"shared":"expert-"+D,te=D===8?"mlp.shared_expert.":"mlp.switch_mlp.",V=["gate_proj","up_proj","down_proj"].map((ee,_e)=>l(G,z+(_e-1)*.27,L,H,1.04,1.37,q,{expert:D,rows:9,cols:9,opacity:_e===2?1:.73,t:.74+.06*_e,src:te+ee})),K=D===8?M:N;P.push(V[1]);for(let ee of V.slice(0,2))g(K,ee,11,{alpha:.25,spread:.17}),g(ee,V[2],6,{alpha:.27});g(V[2],R,21,{alpha:.24})}y(_,M,-1,4,zs,4.7),y(M,R,1,4,ml,4.85),u(_,"4 streams","",-1,{length:43}),u(b[0],p?"Q \xB7 K \xB7 V":"QKV + gates","",1),u(T,p?"Attention":"Recurrent state","",-1,{length:62}),u(x,"Projection","",1),u(M,"Mix","\xD7 4",-1),u(N,"Router","",1),u(P[0],"Experts","\xD7 8",1,{x:6.55,length:67}),u(P[8],"Shared","+ 1",-1),u(R,"Merge","",-1)}return{nodes:c,plates:r,cables:s,labels:a,dots:o,mode:i,layer:e}}function xl(i,e,t){if(i.startsWith("layer-"))return"Layer "+Ft(+i.slice(6))+" \xB7 "+(jt(+i.slice(6))?"Sparse attention":"Gated DeltaNet");if(i.startsWith("expert-"))return"Expert "+e.layers[t-1].ids[+i.slice(7)];let n=jt(t);return{token:"Input token \xB7 "+pn(e.text),next:"Top prediction \xB7 "+pn(e.choices[0][1]),stack:"Explore the decoder",embed:"Token embedding",output:"Language model head",mix:"Four residual streams","projection-0":n?"Query and gate":"Query, key and value",ple:"N-gram lookup","projection-3":"Output gate","projection-1":n?"Key projection":"Decay rate","projection-2":n?"Value projection":"Update strength",memory:n?"Sparse attention":"Recurrent memory",attnOut:"Attention output",moeMix:"Expert input",router:"Expert router",shared:"Shared expert",collect:"Weighted sum"}[i]}function If(i,e,t){let n=e.layers[(i.layer??t)-1];if(e.surface)return e.surface(i,n,t);if(i.expert!=null){let r=vf(n,i.expert);return i.src.endsWith("down_proj")?r.down:i.src.endsWith("up_proj")?r.up:r.gate}switch(i.src){case"embed":return e.embed;case"ple":return e.ple;case"output":return e.output;case"layer":return i.expertInput?n.moe:n.attention;case"attention":return n.memory;case"outputMix":return t===Pe?e.output:e.layers[t].attention;case"moe":return n.moe;case"router":return n.router;default:return Sf(i.src,t)?.values??e.embed}}var Ui=25,dt=Pe+2,Df=[0,.17,.32,.41,.51,.64,.74,.86,1].map(i=>i*.84),yl=[0,.5,...Array.from({length:Pe},(i,e)=>Df.map(t=>e+1+t)).flat(),Pe+1,Pe+1.5,dt],vl=i=>ze(Math.floor(i),1,Pe),Ni=i=>(i-1)*Ui,Qi=-10.3,_l=Ni(Pe)+Ui+Qi;function xt(i){return i<1?Qi-16+16*i:i>Pe+1?_l+16*(i-Pe-1):Qi+(i-1)*Ui}function Nf(i){if(i<1)return i<.5?"Token lookup":"Embedding vector";if(i>=Pe+1)return i<Pe+1.5?"Final mix":"Vocabulary readout";let e=vl(i),t=i-e;return["Input mix","Projections",jt(e)?"Attention":"Gated DeltaNet","Output projection","Expert input","Router","Gate & up","Down projection","Merge"][Df.findLastIndex(r=>r<=t+1e-6)]}function Hs(i,e,t,n){return{id:i,src:i,x:e,y:0,z:0,t,h:5,d:3,w:.15,rows:64,cols:32,color:n,opacity:1}}function jp(i,e,t,n){return{id:i,x:e,y:0,z:0,t,color:n,w:0,h:0,d:0}}function Hr(i,e,t,n,r=!1){let s=t.x-e.x;for(let a=0;a<n;a++){let o=r&&a===0,c=a*.618034%1-.5,l=a*.414214%1-.5,u=[e.x,e.h*c,e.d*l],f=[t.x,t.h*(a%3?c:-c),t.d*(a%3?l:-l)],h=[u[0]+s*.4,u[1],u[2]],d=[f[0]-s*.4,f[1],f[2]];i.cables.push({source:e,target:t,a:u,b:h,c:d,d:f,from:e.color,to:t.color,alpha:o?1.25:r?.05:.18,speed:1,phase:a/n,t0:!r||o?e.t:-10,t1:!r||o?t.t:-9,spark:r?o:a%3===0,lookup:o})}}function Uf(i,e=[]){let t;if(i===0||i===Pe+1){let n=i===0,r=n?pi.mint:pi.gold,s=n?Qi-8:_l+8,a=Hs(n?"embed":"output",s,i+.5,r),o=jp(n?"token":"next",s+(n?-8:8),n?0:dt,r);t={mode:"flight",plates:[a],nodes:[a,o],cables:[],dots:[]};for(let[c,l]of[[50,.4],[18,.7],[8,1.5]])t.dots.push({owner:o,p:[o.x,0,0],color:r,radius:c,intensity:l});n?(Hr(t,o,a,96,!0),Hr(t,a,Hs("mix",Qi,1,pi.mint),160)):(Hr(t,Hs("final",_l,i,pi.gold),a,160),Hr(t,a,o,96,!0))}else{t=zr("layer",i);let n=Ni(i);for(let s of t.nodes)s.x+=n,s.t=i+s.t*.84,s.id==="mix"&&(s.rows=64,s.cols=32);for(let s of t.cables){for(let a of[s.a,s.b,s.c,s.d])a[0]+=n;s.t0=s.source.t,s.t1=s.target.t,(s.target.expert!=null||s.source.expert!=null)&&(s.spark=!0)}let r=t.plates.find(s=>s.id==="collect");Hr(t,r,Hs("mix",n+Ui+Qi,i+1,i===Pe?pi.gold:pi.mint),90)}return e.length&&(pl(t,e),i>0&&i<=Pe&&Cf(t,e,Ni(i))),t.visible=!0,t.index=i,Di(t)}function Ff(i,e,t=[],n=1){for(let s of i.cables){s.pose.gain=n;let a=t[s.slot]??e;if(s.lookup){let o=i.index===0,c=o?a.id:a.choices[0][0],l=5*(.5-(c+.5)/Ki);o?s.pose.c[1]=s.pose.d[1]=l:s.pose.a[1]=s.pose.b[1]=l,s.pose.gain=c<0?0:1}if(s.source.id==="router"&&s.target.expert!=null){let o=a.layers[i.index-1],c=o.ids[s.target.expert];s.pose.a[1]=s.pose.b[1]=s.source.h*((Math.floor(c/16)+.5)/16-.5),s.pose.a[2]=s.pose.b[2]=s.source.d*(.5-(c%16+.5)/16),s.pose.gain=n*(.65+o.scores[s.target.expert]*3)}s.lookup&&(s.pose.a[2]=s.pose.b[2]=s.pose.c[2]=s.pose.d[2]=0),s.source.id==="embed"&&(s.pose.a[2]=s.pose.b[2]=0,s.pose.a[1]=s.pose.b[1]=5*(.5-(a.id+.5)/Ki))}for(let s of i.plates)s.slot!=null&&(s.score=t[s.slot].layers[i.index-1].scores[s.expert]);let r=new Map;for(let s of i.cables)r.set(s.a,s.pose.a),r.set(s.d,s.pose.d);for(let s of i.dots)s.pose.p=r.get(s.p)??s.p,s.pose.gain=n*n,s.slot!=null&&i.index===Pe+1&&(s.pose.gain=t[s.slot].choices[0][0]<0?0:1);i.revision++}var Of=.49,Sl=Math.cos(Of),Bf=Math.sin(Of),kf=xt(0),zf=xt(dt),Ml=zf-kf,Yp=Bf*Math.sin(Math.atan(.125));function Hf(i,e,t,n,r,s,a){let o=Math.min(e/22,Math.max(1,t-60)/11),c=Math.min(e*.91/(Ml*Sl),Math.max(1,t-120)/(Ml*Yp+14)),l=c/o,u=Math.max(c,o*r),f=u*Sl,h=e/(2*f),d=Math.min(Ml/2,Math.max(6,h*.92)),g=s??ze(n,kf+d,zf-d),y=ze(a,-t*.4/u,t*.4/u);return i.left=-e/(2*u),i.right=-i.left,i.top=y+t/(2*u),i.bottom=y-t/(2*u),i.position.set(g+1e3*Bf,125,1e3*Sl),i.lookAt(g,0,0),i.updateProjectionMatrix(),i.updateMatrixWorld(),{scale:u,minimum:l,horizontal:f,half:h,focus:g,panY:y}}var xh=0,Ql=1,_h=2;var us=1,yh=2,Mr=3,kn=0,qt=1,zn=2,Wi=0,wr=1,fs=2,ec=3,tc=4,vh=5;var qi=100,Sh=101,Mh=102,wh=103,bh=104,Ah=200,Th=201,Eh=202,Ch=203,nc=204,ic=205,Rh=206,Ph=207,Lh=208,Ih=209,Dh=210,Nh=211,Uh=212,Fh=213,Oh=214,pa=0,ma=1,ga=2,pr=3,xa=4,_a=5,ya=6,va=7,rc=0,Bh=1,kh=2,Hn=0,sc=1,ac=2,oc=3,lc=4,cc=5,uc=6,fc=7;var hc=300,Xi=301,br=302,Za=303,Ja=304,Sa=1e3,Nn=1001,Ma=1002,vt=1003,zh=1004;var hs=1005;var Vt=1006,$a=1007;var li=1008;var on=1009,dc=1010,pc=1011,Ar=1012,Ka=1013,Tn=1014,En=1015,Cn=1016,Qa=1017,eo=1018,ji=1020,mc=35902,gc=35899,xc=1021,_c=1022,Rn=1023,si=1026,ci=1027,yc=1028,to=1029,Ci=1030,no=1031;var io=1033,ds=33776,ps=33777,ms=33778,gs=33779,ro=35840,so=35841,ao=35842,oo=35843,lo=36196,co=37492,uo=37496,fo=37488,ho=37489,xs=37490,po=37491,mo=37808,go=37809,xo=37810,_o=37811,yo=37812,vo=37813,So=37814,Mo=37815,wo=37816,bo=37817,Ao=37818,To=37819,Eo=37820,Co=37821,Ro=36492,Po=36494,Lo=36495,Io=36283,Do=36284,_s=36285,No=36286;var Yr=2300,wa=2301,ha=2302,ql=2303,Xl=2400,jl=2401,Yl=2402;var Hh=3200;var vc=0,Gh=1,ui="",nn="srgb",Zr="srgb-linear",Jr="linear",tt="srgb";var da=7680;var Vh=519,Wh=512,qh=513,Xh=514,Sc=515,jh=516,Yh=517,Mc=518,wc=519,Zh=35044;var bc="300 es",gn=2e3,$r=2001;function Zp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Jp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jh(){let i=Kr("canvas");return i.style.display="block",i}var Gf={},mr=null;function Ac(...i){let e="THREE."+i.shift();mr?mr("log",e,...i):console.log(e,...i)}function $h(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=$h(i);let e="THREE."+i.shift();if(mr)mr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function De(...i){i=$h(i);let e="THREE."+i.shift();if(mr)mr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function jr(...i){let e=i.join(" ");e in Gf||(Gf[e]=!0,Le(...i))}function Kh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Qh={[pa]:pa,[ga]:ya,[xa]:xa,[pr]:_a,[ma]:ma,[ya]:ga,[va]:va,[_a]:pr},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wl=Math.PI/180,ba=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function $p(i,e){return(i%e+e)%e}function bl(i,e,t){return(1-t)*i+t*e}function ed(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kp(i,e){if(e.constructor===Float32Array)return i;let t=Tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qp(i,e){if(e.constructor===Float32Array)return i;let t=Tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],h=s[a+0],d=s[a+1],g=s[a+2],y=s[a+3];if(f!==y||c!==h||l!==d||u!==g){let m=c*h+l*d+u*g+f*y;m<0&&(h=-h,d=-d,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);p=Math.sin(p*_)/b,o=Math.sin(o*_)/b,c=c*p+h*o,l=l*p+d*o,u=u*p+g*o,f=f*p+y*o}else{c=c*p+h*o,l=l*p+d*o,u=u*p+g*o,f=f*p+y*o;let _=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=_,l*=_,u*=_,f*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[a],h=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+u*f+c*d-l*h,e[t+1]=c*g+u*h+l*f-o*d,e[t+2]=l*g+u*d+o*h-c*f,e[t+3]=u*g-o*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),f=o(s/2),h=c(n/2),d=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"YZX":this._x=h*u*f+l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f-h*d*g;break;case"XZY":this._x=h*u*f-l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f+h*d*g;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(a-r)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(s-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+c*l+a*f-o*u,this.y=n+c*u+o*l-s*f,this.z=r+c*f+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Al.copy(this).projectOnVector(e),this.sub(Al)}reflect(e){return this.sub(Al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new B,Vf=new On,Ne=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],y=r[0],m=r[3],p=r[6],_=r[1],b=r[4],w=r[7],A=r[2],T=r[5],x=r[8];return s[0]=a*y+o*_+c*A,s[3]=a*m+o*b+c*T,s[6]=a*p+o*w+c*x,s[1]=l*y+u*_+f*A,s[4]=l*m+u*b+f*T,s[7]=l*p+u*w+f*x,s[2]=h*y+d*_+g*A,s[5]=h*m+d*b+g*T,s[8]=h*p+d*w+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,h=o*c-u*s,d=l*s-a*c,g=t*f+n*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(r*l-u*n)*y,e[2]=(o*n-r*a)*y,e[3]=h*y,e[4]=(u*t-r*c)*y,e[5]=(r*s-o*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new Ne,Wf=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function em(){let i={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===tt&&(r.r=ri(r.r),r.g=ri(r.g),r.b=ri(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(r.r=dr(r.r),r.g=dr(r.g),r.b=dr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ui?Jr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zr]:{primaries:e,whitePoint:n,transfer:Jr,toXYZ:Wf,fromXYZ:qf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:Wf,fromXYZ:qf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var We=em();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var er,Aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=Kr("canvas")),er.width=e.width,er.height=e.height;let r=er.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ri(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tm=0,gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(El(r[a].image)):s.push(El(r[a]))}else s=El(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function El(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var nm=0,Cl=new B,Zt=class i extends Fn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Nn,r=Nn,s=Vt,a=li,o=Rn,c=on,l=i.DEFAULT_ANISOTROPY,u=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=ys(),this.name="",this.source=new gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sa:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sa:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=hc;Zt.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,w=(d+1)/2,A=(p+1)/2,T=(u+h)/4,x=(f+y)/4,M=(g+m)/4;return b>w&&b>A?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=T/n,s=x/n):w>A?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=T/r,s=M/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=x/s,r=M/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-y)/_,this.z=(h-u)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Zt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wt=class extends Ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qr=class extends Zt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vt,this.minFilter=vt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends Zt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vt,this.minFilter=vt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var at=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,o,c,l,u,f,h,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,f,h,d,g,y,m)}set(e,t,n,r,s,a,o,c,l,u,f,h,d,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tr.setFromMatrixColumn(e,0).length(),s=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=a*u,d=a*f,g=o*u,y=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+g*l,t[5]=h-y*l,t[9]=-o*c,t[2]=y-h*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,g=l*u,y=l*f;t[0]=h+y*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=y+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,g=l*u,y=l*f;t[0]=h-y*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,d=a*f,g=o*u,y=o*f;t[0]=c*u,t[4]=g*l-d,t[8]=h*l+y,t[1]=c*f,t[5]=y*l+h,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,d=a*l,g=o*c,y=o*l;t[0]=c*u,t[4]=y-h*f,t[8]=g*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*f+g,t[10]=h-y*f}else if(e.order==="XZY"){let h=a*c,d=a*l,g=o*c,y=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+y,t[5]=a*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(im,e,rm)}lookAt(e,t,n){let r=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),mi.crossVectors(n,en),mi.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),mi.crossVectors(n,en)),mi.normalize(),Gs.crossVectors(en,mi),r[0]=mi.x,r[4]=Gs.x,r[8]=en.x,r[1]=mi.y,r[5]=Gs.y,r[9]=en.y,r[2]=mi.z,r[6]=Gs.z,r[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],_=n[3],b=n[7],w=n[11],A=n[15],T=r[0],x=r[4],M=r[8],N=r[12],R=r[1],P=r[5],D=r[9],z=r[13],L=r[2],H=r[6],q=r[10],G=r[14],te=r[3],V=r[7],K=r[11],ee=r[15];return s[0]=a*T+o*R+c*L+l*te,s[4]=a*x+o*P+c*H+l*V,s[8]=a*M+o*D+c*q+l*K,s[12]=a*N+o*z+c*G+l*ee,s[1]=u*T+f*R+h*L+d*te,s[5]=u*x+f*P+h*H+d*V,s[9]=u*M+f*D+h*q+d*K,s[13]=u*N+f*z+h*G+d*ee,s[2]=g*T+y*R+m*L+p*te,s[6]=g*x+y*P+m*H+p*V,s[10]=g*M+y*D+m*q+p*K,s[14]=g*N+y*z+m*G+p*ee,s[3]=_*T+b*R+w*L+A*te,s[7]=_*x+b*P+w*H+A*V,s[11]=_*M+b*D+w*q+A*K,s[15]=_*N+b*z+w*G+A*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15],_=c*d-l*h,b=o*d-l*f,w=o*h-c*f,A=a*d-l*u,T=a*h-c*u,x=a*f-o*u;return t*(y*_-m*b+p*w)-n*(g*_-m*A+p*T)+r*(g*b-y*A+p*x)-s*(g*w-y*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(s*u-o*c)+r*(s*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],_=t*o-n*a,b=t*c-r*a,w=t*l-s*a,A=n*c-r*o,T=n*l-s*o,x=r*l-s*c,M=u*y-f*g,N=u*m-h*g,R=u*p-d*g,P=f*m-h*y,D=f*p-d*y,z=h*p-d*m,L=_*z-b*D+w*P+A*R-T*N+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/L;return e[0]=(o*z-c*D+l*P)*H,e[1]=(r*D-n*z-s*P)*H,e[2]=(y*x-m*T+p*A)*H,e[3]=(h*T-f*x-d*A)*H,e[4]=(c*R-a*z-l*N)*H,e[5]=(t*z-r*R+s*N)*H,e[6]=(m*w-g*x-p*b)*H,e[7]=(u*x-h*w+d*b)*H,e[8]=(a*D-o*R+l*M)*H,e[9]=(n*R-t*D-s*M)*H,e[10]=(g*T-y*w+p*_)*H,e[11]=(f*w-u*T-d*_)*H,e[12]=(o*N-a*P-c*M)*H,e[13]=(t*P-n*N+r*M)*H,e[14]=(y*b-g*A-m*_)*H,e[15]=(u*A-f*b+h*_)*H,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,f=o+o,h=s*l,d=s*u,g=s*f,y=a*u,m=a*f,p=o*f,_=c*l,b=c*u,w=c*f,A=n.x,T=n.y,x=n.z;return r[0]=(1-(y+p))*A,r[1]=(d+w)*A,r[2]=(g-b)*A,r[3]=0,r[4]=(d-w)*T,r[5]=(1-(h+p))*T,r[6]=(m+_)*T,r[7]=0,r[8]=(g+b)*x,r[9]=(m-_)*x,r[10]=(1-(h+y))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=tr.set(r[0],r[1],r[2]).length(),o=tr.set(r[4],r[5],r[6]).length(),c=tr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Mn.copy(this);let l=1/a,u=1/o,f=1/c;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=u,Mn.elements[5]*=u,Mn.elements[6]*=u,Mn.elements[8]*=f,Mn.elements[9]*=f,Mn.elements[10]*=f,t.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,r,s,a,o=gn,c=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),g,y;if(c)g=s/(a-s),y=a*s/(a-s);else if(o===gn)g=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===$r)g=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=gn,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),g,y;if(c)g=1/(a-s),y=a/(a-s);else if(o===gn)g=-2/(a-s),y=-(a+s)/(a-s);else if(o===$r)g=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new B,Mn=new at,im=new B(0,0,0),rm=new B(1,1,1),mi=new B,Gs=new B,en=new B,Xf=new at,jf=new On,Si=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jf.setFromEuler(this),this.setFromQuaternion(jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sm=0,Yf=new B,nr=new On,Qn=new at,Vs=new B,Gr=new B,am=new B,om=new On,Zf=new B(1,0,0),Jf=new B(0,1,0),$f=new B(0,0,1),Kf={type:"added"},lm={type:"removed"},ir={type:"childadded",child:null},Rl={type:"childremoved",child:null},Jt=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Si,n=new On,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new at},normalMatrix:{value:new Ne}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(Zf,e)}rotateY(e){return this.rotateOnAxis(Jf,e)}rotateZ(e){return this.rotateOnAxis($f,e)}translateOnAxis(e,t){return Yf.copy(e).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zf,e)}translateY(e){return this.translateOnAxis(Jf,e)}translateZ(e){return this.translateOnAxis($f,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vs.copy(e):Vs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Gr,Vs,this.up):Qn.lookAt(Vs,Gr,this.up),this.quaternion.setFromRotationMatrix(Qn),r&&(Qn.extractRotation(r.matrixWorld),nr.setFromRotationMatrix(Qn),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kf),ir.child=e,this.dispatchEvent(ir),ir.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lm),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kf),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,om,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Jt.DEFAULT_UP=new B(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function Pl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=We.workingColorSpace){if(e=$p(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Pl(a,s,e+1/3),this.g=Pl(a,s,e),this.b=Pl(a,s,e-1/3)}return We.colorSpaceToWorking(this,r),this}setStyle(e,t=nn){function n(s){s!==void 0&&parseFloat(s)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=td[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return We.workingToColorSpace(Bt.copy(this),e),Math.round(qe(Bt.r*255,0,255))*65536+Math.round(qe(Bt.g*255,0,255))*256+Math.round(qe(Bt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(Bt.copy(this),t);let n=Bt.r,r=Bt.g,s=Bt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=nn){We.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,r=Bt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Ws);let n=bl(gi.h,Ws.h,t),r=bl(gi.s,Ws.s,t),s=bl(gi.l,Ws.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new je;je.NAMES=td;var yr=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wn=new B,ei=new B,Ll=new B,ti=new B,rr=new B,sr=new B,Qf=new B,Il=new B,Dl=new B,Nl=new B,Ul=new pt,Fl=new pt,Ol=new pt,vi=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wn.subVectors(e,t),r.cross(wn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){wn.subVectors(r,t),ei.subVectors(n,t),Ll.subVectors(e,t);let a=wn.dot(wn),o=wn.dot(ei),c=wn.dot(Ll),l=ei.dot(ei),u=ei.dot(Ll),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(l*c-o*u)*h,g=(a*u-o*c)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(o,ti.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(e,t),Fl.fromBufferAttribute(e,n),Ol.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ul,s.x),a.addScaledVector(Fl,s.y),a.addScaledVector(Ol,s.z),a}static isFrontFacing(e,t,n,r){return wn.subVectors(n,t),ei.subVectors(e,t),wn.cross(ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),wn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;rr.subVectors(r,n),sr.subVectors(s,n),Il.subVectors(e,n);let c=rr.dot(Il),l=sr.dot(Il);if(c<=0&&l<=0)return t.copy(n);Dl.subVectors(e,r);let u=rr.dot(Dl),f=sr.dot(Dl);if(u>=0&&f<=u)return t.copy(r);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(rr,a);Nl.subVectors(e,s);let d=rr.dot(Nl),g=sr.dot(Nl);if(g>=0&&d<=g)return t.copy(s);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(sr,o);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Qf.subVectors(s,r),o=(f-u)/(f-u+(d-g)),t.copy(r).addScaledVector(Qf,o);let p=1/(m+y+h);return a=y*p,o=h*p,t.copy(n).addScaledVector(rr,a).addScaledVector(sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bn):bn.fromBufferAttribute(s,a),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qs.copy(n.boundingBox)),qs.applyMatrix4(e.matrixWorld),this.union(qs)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),Xs.subVectors(this.max,Vr),ar.subVectors(e.a,Vr),or.subVectors(e.b,Vr),lr.subVectors(e.c,Vr),xi.subVectors(or,ar),_i.subVectors(lr,or),Fi.subVectors(ar,lr);let t=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Fi.z,Fi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Fi.z,0,-Fi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Fi.y,Fi.x,0];return!Bl(t,ar,or,lr,Xs)||(t=[1,0,0,0,1,0,0,0,1],!Bl(t,ar,or,lr,Xs))?!1:(js.crossVectors(xi,_i),t=[js.x,js.y,js.z],Bl(t,ar,or,lr,Xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ni=[new B,new B,new B,new B,new B,new B,new B,new B],bn=new B,qs=new Mi,ar=new B,or=new B,lr=new B,xi=new B,_i=new B,Fi=new B,Vr=new B,Xs=new B,js=new B,Oi=new B;function Bl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Oi.fromArray(i,s);let o=r.x*Math.abs(Oi.x)+r.y*Math.abs(Oi.y)+r.z*Math.abs(Oi.z),c=e.dot(Oi),l=t.dot(Oi),u=n.dot(Oi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var yt=new B,Ys=new Xe,um=0,Un=class extends Fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:um++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zh,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?Tc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ys.fromBufferAttribute(this,t),Ys.applyMatrix3(e),this.setXY(t,Ys.x,Ys.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qp(e,this.array)}};var es=class extends Un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ts=class extends Un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var kt=class extends Un{constructor(e,t,n){super(new Float32Array(e),t,n)}},fm=new Mi,Wr=new B,kl=new B,wi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Wr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(kl)),this.expandByPoint(Wr.copy(e.center).sub(kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hm=0,mn=new at,zl=new Jt,cr=new B,tn=new Mi,qr=new Mi,Pt=new B,xn=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zp(e)?ts:es)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ne().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(tn.min,qr.min),tn.expandByPoint(Pt),Pt.addVectors(tn.max,qr.max),tn.expandByPoint(Pt)):(tn.expandByPoint(qr.min),tn.expandByPoint(qr.max))}tn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Pt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Pt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Pt.fromBufferAttribute(o,l),c&&(cr.fromBufferAttribute(e,l),Pt.add(cr)),r=Math.max(r,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Un(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new B,c[N]=new B;let u=new B,f=new B,h=new B,d=new Xe,g=new Xe,y=new Xe,m=new B,p=new B;function _(N,R,P){l[N]=l[R]=l[P]=1,u.fromBufferAttribute(n,N),f.fromBufferAttribute(n,R),h.fromBufferAttribute(n,P),d.fromBufferAttribute(s,N),g.fromBufferAttribute(s,R),y.fromBufferAttribute(s,P),f.sub(u),h.sub(u),g.sub(d),y.sub(d);let D=1/(g.x*y.y-y.x*g.y);isFinite(D)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(D),p.copy(h).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(D),o[N].add(m),o[R].add(m),o[P].add(m),c[N].add(p),c[R].add(p),c[P].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let N=0,R=b.length;N<R;++N){let P=b[N],D=P.start,z=P.count;for(let L=D,H=D+z;L<H;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let w=new B,A=new B,T=new B,x=new B;function M(N){T.fromBufferAttribute(r,N),x.copy(T);let R=o[N];w.copy(R),w.sub(T.multiplyScalar(T.dot(R))).normalize(),A.crossVectors(x,R);let D=A.dot(c[N])<0?-1:1;a.setXYZW(N,w.x,w.y,w.z,D)}for(let N=0,R=n.count;N<R;++N)l[N]&&M(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new B,s=new B,a=new B,o=new B,c=new B,l=new B,u=new B,f=new B;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u),d=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?d=c[y]*o.data.stride+o.offset:d=c[y]*u;for(let p=0;p<u;p++)h[g++]=l[d++]}return new Un(h,u,f)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hl=new B,dm=new B,pm=new Ne,An=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Hl.subVectors(n,t).cross(dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Hl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pm.getNormalMatrix(e),r=this.coplanarPoint(Hl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mm=0,ai=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=wr,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new An().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ii=new B,Gl=new B,Zs=new B,Js=new B,Hi=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Gl.copy(e).add(t).multiplyScalar(.5),Zs.copy(t).sub(e).normalize(),Js.copy(this.origin).sub(Gl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Zs),o=Js.dot(this.direction),c=-Js.dot(Zs),l=Js.lengthSq(),u=Math.abs(1-a*a),f,h,d,g;if(u>0)if(f=a*c-o,h=a*o-c,g=s*u,f>=0)if(h>=-g)if(h<=g){let y=1/u;f*=y,h*=y,d=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Gl).addScaledVector(Zs,h),d}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),r=ii.dot(ii)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,g=t.x-a.x,y=t.y-a.y,m=t.z-a.z,p=n.x-a.x,_=n.y-a.y,b=n.z-a.z,w=Math.abs(c),A=Math.abs(l),T=Math.abs(u),x,M,N,R,P,D,z,L,H,q,G,te;if(w>=A&&w>=T?(N=c,D=f,H=g,te=p,c>=0?(x=l,M=u,R=h,P=d,z=y,L=m,q=_,G=b):(x=u,M=l,R=d,P=h,z=m,L=y,q=b,G=_)):A>=T?(N=l,D=h,H=y,te=_,l>=0?(x=u,M=c,R=d,P=f,z=m,L=g,q=b,G=p):(x=c,M=u,R=f,P=d,z=g,L=m,q=p,G=b)):(N=u,D=d,H=m,te=b,u>=0?(x=c,M=l,R=f,P=h,z=g,L=y,q=p,G=_):(x=l,M=c,R=h,P=f,z=y,L=g,q=_,G=p)),N===0)return null;let V=x/N,K=M/N,ee=1/N,_e=R-V*D,be=P-K*D,j=z-V*H,oe=L-K*H,ye=q-V*te,Ae=G-K*te,de=ye*oe-Ae*j,Ie=_e*Ae-be*ye,gt=j*be-oe*_e;if(r){if(de<0||Ie<0||gt<0)return null}else if((de<0||Ie<0||gt<0)&&(de>0||Ie>0||gt>0))return null;let Ce=de+Ie+gt;if(Ce===0)return null;let Ze=ee*(de*D+Ie*H+gt*te);return(Ce>0?Ze<0:Ze>0)?null:this.at(Ze/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ca=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},eh=new at,Bi=new Hi,$s=new wi,th=new B,Ks=new B,Qs=new B,ea=new B,Vl=new B,ta=new B,nh=new B,na=new B,sn=class extends Jt{constructor(e=new xn,t=new Ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ta.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],f=s[c];u!==0&&(Vl.fromBufferAttribute(f,e),a?ta.addScaledVector(Vl,u):ta.addScaledVector(Vl.sub(t),u))}t.add(ta)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(s),Bi.copy(e.ray).recast(e.near),!($s.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere($s,th)===null||Bi.origin.distanceToSquared(th)>(e.far-e.near)**2))&&(eh.copy(s).invert(),Bi.copy(e.ray).applyMatrix4(eh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let w=_,A=b;w<A;w+=3){let T=o.getX(w),x=o.getX(w+1),M=o.getX(w+2);r=ia(this,p,e,n,l,u,f,T,x,M),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=o.getX(m),b=o.getX(m+1),w=o.getX(m+2);r=ia(this,a,e,n,l,u,f,_,b,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let w=_,A=b;w<A;w+=3){let T=w,x=w+1,M=w+2;r=ia(this,p,e,n,l,u,f,T,x,M),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=m,b=m+1,w=m+2;r=ia(this,a,e,n,l,u,f,_,b,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function gm(i,e,t,n,r,s,a,o){let c;if(e.side===qt?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===kn,o),c===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(na);return l<t.near||l>t.far?null:{distance:l,point:na.clone(),object:i}}function ia(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Ks),i.getVertexPosition(c,Qs),i.getVertexPosition(l,ea);let u=gm(i,e,t,n,Ks,Qs,ea,nh);if(u){let f=new B;vi.getBarycoord(nh,Ks,Qs,ea,f),r&&(u.uv=vi.getInterpolatedAttribute(r,o,c,l,f,new Xe)),s&&(u.uv1=vi.getInterpolatedAttribute(s,o,c,l,f,new Xe)),a&&(u.normal=vi.getInterpolatedAttribute(a,o,c,l,f,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new B,materialIndex:0};vi.getNormal(Ks,Qs,ea,h.normal),u.face=h,u.barycoord=f}return u}var vr=class extends Zt{constructor(e=null,t=1,n=1,r,s,a,o,c,l=vt,u=vt,f,h){super(null,a,o,c,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=new wi,xm=new Xe(.5,.5),ra=new B,Gi=class{constructor(e=new An,t=new An,n=new An,r=new An,s=new An,a=new An){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],f=s[5],h=s[6],d=s[7],g=s[8],y=s[9],m=s[10],p=s[11],_=s[12],b=s[13],w=s[14],A=s[15];if(r[0].setComponents(l-a,d-u,p-g,A-_).normalize(),r[1].setComponents(l+a,d+u,p+g,A+_).normalize(),r[2].setComponents(l+o,d+f,p+y,A+b).normalize(),r[3].setComponents(l-o,d-f,p-y,A-b).normalize(),n)r[4].setComponents(c,h,m,w).normalize(),r[5].setComponents(l-c,d-h,p-m,A-w).normalize();else if(r[4].setComponents(l-c,d-h,p-m,A-w).normalize(),t===gn)r[5].setComponents(l+c,d+h,p+m,A+w).normalize();else if(t===$r)r[5].setComponents(c,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){ki.center.set(0,0,0);let t=xm.distanceTo(e.center);return ki.radius=.7071067811865476+t,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ra.x=r.normal.x>0?e.max.x:e.min.x,ra.y=r.normal.y>0?e.max.y:e.min.y,ra.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ih=new at,Ra=class i{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];ih.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Gi),n[r].setFromProjectionMatrix(ih,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Gi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Pa=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},La=new B,Ia=new B,rh=new at,Xr=new Hi,sa=new wi,Wl=new B,sh=new B,Da=class extends Jt{constructor(e=new xn,t=new Pa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)La.fromBufferAttribute(t,r-1),Ia.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=La.distanceTo(Ia);e.setAttribute("lineDistance",new kt(n,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),sa.radius+=s,e.ray.intersectsSphere(sa)===!1)return;rh.copy(r).invert(),Xr.copy(e.ray).applyMatrix4(rh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=d,m=g-1;y<m;y+=l){let p=u.getX(y),_=u.getX(y+1),b=aa(this,e,Xr,c,p,_,y);b&&t.push(b)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(d),p=aa(this,e,Xr,c,y,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=d,m=g-1;y<m;y+=l){let p=aa(this,e,Xr,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=aa(this,e,Xr,c,g-1,d,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function aa(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(La.fromBufferAttribute(o,r),Ia.fromBufferAttribute(o,s),t.distanceSqToSegment(La,Ia,Wl,sh)>n)return;Wl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Wl);if(!(l<e.near||l>e.far))return{distance:l,point:sh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ah=new B,oh=new B,ns=class extends Da{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)ah.fromBufferAttribute(t,r),oh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ah.distanceTo(oh);e.setAttribute("lineDistance",new kt(n,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Na=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lh=new at,Zl=new Hi,oa=new wi,la=new B,is=class extends Jt{constructor(e=new xn,t=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),oa.radius+=s,e.ray.intersectsSphere(oa)===!1)return;lh.copy(r).invert(),Zl.copy(e.ray).applyMatrix4(lh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=h,y=d;g<y;g++){let m=l.getX(g);la.fromBufferAttribute(f,m),ch(la,m,c,r,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=h,y=d;g<y;g++)la.fromBufferAttribute(f,g),ch(la,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ch(i,e,t,n,r,s,a){let o=Zl.distanceSqToPoint(i);if(o<t){let c=new B;Zl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var rs=class extends Zt{constructor(e=[],t=Xi,n,r,s,a,o,c,l,u){super(e,t,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var oi=class extends Zt{constructor(e,t,n=Tn,r,s,a,o=vt,c=vt,l,u=si,f=1){if(u!==si&&u!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ss=class extends oi{constructor(e,t=Tn,n=Xi,r,s,a=vt,o=vt,c,l=si){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},as=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bi=class i extends xn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(f,2));function g(y,m,p,_,b,w,A,T,x,M,N){let R=w/x,P=A/M,D=w/2,z=A/2,L=T/2,H=x+1,q=M+1,G=0,te=0,V=new B;for(let K=0;K<q;K++){let ee=K*P-z;for(let _e=0;_e<H;_e++){let be=_e*R-D;V[y]=be*_,V[m]=ee*b,V[p]=L,l.push(V.x,V.y,V.z),V[y]=0,V[m]=0,V[p]=T>0?1:-1,u.push(V.x,V.y,V.z),f.push(_e/x),f.push(1-K/M),G+=1}}for(let K=0;K<M;K++)for(let ee=0;ee<x;ee++){let _e=h+ee+H*K,be=h+ee+H*(K+1),j=h+(ee+1)+H*(K+1),oe=h+(ee+1)+H*K;c.push(_e,be,oe),c.push(be,j,oe),te+=6}o.addGroup(d,te,N),d+=te,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vi=class i extends xn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,f=e/o,h=t/c,d=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let _=p*h-a;for(let b=0;b<l;b++){let w=b*f-s;g.push(w,-_,0),y.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let b=_+l*p,w=_+l*(p+1),A=_+1+l*(p+1),T=_+1+l*p;d.push(b,w,T),d.push(w,A,T)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(y,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Yi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(uh(r))r.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(uh(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=Yi(i[t]);for(let r in n)e[r]=n[r]}return e}function uh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _m(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ec(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var nd={clone:Yi,merge:zt},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=_m(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(r.value);break;case"v2":this.uniforms[n].value=new Xe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new B().fromArray(r.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ne().fromArray(r.value);break;case"m4":this.uniforms[n].value=new at().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ua=class extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fa=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oa=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ur(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ba=class extends Ai{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case jl:s=e,o=2*t-n;break;case Yl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jl:a=e,c=2*n-t;break;case Yl:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),y=g*g,m=y*g,p=-h*m+2*h*y-h*g,_=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,b=(-1-d)*m+(1.5+d)*y+.5*g,w=d*m-d*y;for(let A=0;A!==o;++A)s[A]=p*a[u+A]+_*a[l+A]+b*a[c+A]+w*a[f+A];return s}},ka=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==o;++h)s[h]=a[l+h]*f+a[c+h]*u;return s}},za=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ha=class extends Ai{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-t)/(r-t),y=1-g;for(let m=0;m!==o;++m)s[m]=a[l+m]*y+a[c+m]*g;return s}let h=o*2,d=e-1;for(let g=0;g!==o;++g){let y=a[l+g],m=a[c+g],p=d*h+g*2,_=f[p],b=f[p+1],w=e*h+g*2,A=u[w],T=u[w+1],x=Mm(n,t,_,A,r);s[g]=id(x,y,b,T,m)}return s}};function id(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Sm(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function Mm(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=id(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let c=Sm(s,e,t,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var an=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ur(t,this.TimeBufferType),this.values=ur(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ur(e.times,Array),values:ur(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),ca(e.settings)&&(n.settings={inTangents:ur(e.settings.inTangents,Array),outTangents:ur(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ha(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Yr:t=this.InterpolantFactoryMethodDiscrete;break;case wa:t=this.InterpolantFactoryMethodLinear;break;case ha:t=this.InterpolantFactoryMethodSmooth;break;case ql:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ca(this.settings)&&(fh(this.settings.inTangents,e),fh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ca(this.settings)&&(hh(this.settings.inTangents,e),hh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){De("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){De("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Jp(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){De("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ha,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let f=o*n,h=f-n,d=f+n;for(let g=0;g!==n;++g){let y=t[f+g];if(y!==t[h+g]||y!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,ca(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function fh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function hh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=wa;var Ti=class extends an{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Yr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends an{constructor(e,t,n,r){super(e,t,n,r)}};Ga.prototype.ValueTypeName="color";var Va=class extends an{constructor(e,t,n,r){super(e,t,n,r)}};Va.prototype.ValueTypeName="number";var Wa=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)On.slerpFlat(s,0,a,l-o,a,l,c);return s}},os=class extends an{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}};os.prototype.ValueTypeName="quaternion";os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends an{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Yr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends an{constructor(e,t,n,r){super(e,t,n,r)}};qa.prototype.ValueTypeName="vector";var Xa=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rd=new Xa,ja=class{constructor(e){this.manager=e!==void 0?e:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=new B,fa=new On,Dn=new B,ls=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ua,fa,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,fa,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ua,fa,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,fa,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yi=new B,dh=new Xe,ph=new Xe,rn=class extends ls{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,dh,ph),t.subVectors(ph,dh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Bn=class extends ls{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var fr=-90,hr=1,Sr=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rn(fr,hr,e,t);r.layers=this.layers,this.add(r);let s=new rn(fr,hr,e,t);s.layers=this.layers,this.add(s);let a=new rn(fr,hr,e,t);a.layers=this.layers,this.add(a);let o=new rn(fr,hr,e,t);o.layers=this.layers,this.add(o);let c=new rn(fr,hr,e,t);c.layers=this.layers,this.add(c);let l=new rn(fr,hr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===gn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ya=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cc="\\[\\]\\.:\\/",wm=new RegExp("["+Cc+"]","g"),Rc="[^"+Cc+"]",bm="[^"+Cc.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Rc),Tm=/(WCOD+)?/.source.replace("WCOD",bm),Em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),Rm=new RegExp("^"+Am+Tm+Em+Cm+"$"),Pm=["material","materials","bones","map"],Jl=class{constructor(e,t,n){let r=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},st=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(e){let t=Rm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Pm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;De("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=Jl;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cy=new Float32Array(1);var mh=new at,cs=class{constructor(e,t,n=0,r=1/0){this.ray=new Hi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):De("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mh),this}intersectObject(e,t=!0,n=[]){return $l(e,this,n,t),n.sort(gh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)$l(e[r],this,n,t);return n.sort(gh),n}};function gh(i,e){return i.distance-e.distance}function $l(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)$l(s[a],e,t,!0)}}var Kl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function Pc(i,e,t,n){let r=Lm(n);switch(t){case xc:return i*e;case yc:return i*e/r.components*r.byteLength;case to:return i*e/r.components*r.byteLength;case Ci:return i*e*2/r.components*r.byteLength;case no:return i*e*2/r.components*r.byteLength;case _c:return i*e*3/r.components*r.byteLength;case Rn:return i*e*4/r.components*r.byteLength;case io:return i*e*4/r.components*r.byteLength;case ds:case ps:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ms:case gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case so:case oo:return Math.max(i,16)*Math.max(e,8)/4;case ro:case ao:return Math.max(i,8)*Math.max(e,8)/2;case lo:case co:case fo:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case xs:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ro:case Po:case Lo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Io:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _s:case No:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lm(i){switch(i){case on:case dc:return{byteLength:1,components:1};case Ar:case pc:case Cn:return{byteLength:2,components:1};case Qa:case eo:return{byteLength:2,components:4};case Tn:case Ka:case En:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Td(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Dm(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){let g=f[h],y=f[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,f[h]=y)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let y=f[d];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ym=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Ag=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Lg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ig=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Vg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,_x=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ex=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,zx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Gx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Yx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$x=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Kx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,e_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,t_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,r_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,l_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,f_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,h_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ke={alphahash_fragment:Nm,alphahash_pars_fragment:Um,alphamap_fragment:Fm,alphamap_pars_fragment:Om,alphatest_fragment:Bm,alphatest_pars_fragment:km,aomap_fragment:zm,aomap_pars_fragment:Hm,batching_pars_vertex:Gm,batching_vertex:Vm,begin_vertex:Wm,beginnormal_vertex:qm,bsdfs:Xm,iridescence_fragment:jm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Km,color_fragment:Qm,color_pars_fragment:eg,color_pars_vertex:tg,color_vertex:ng,common:ig,defaultnormal_vertex:rg,displacementmap_pars_vertex:sg,displacementmap_vertex:ag,emissivemap_fragment:og,emissivemap_pars_fragment:lg,colorspace_fragment:cg,colorspace_pars_fragment:ug,envmap_fragment:fg,envmap_common_pars_fragment:hg,envmap_pars_fragment:dg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Ag,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:xg,fog_fragment:_g,fog_pars_fragment:yg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:Sg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:wg,lights_pars_begin:bg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Eg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Rg,lights_physical_fragment:Pg,lights_physical_pars_fragment:Lg,lights_fragment_begin:Ig,lights_fragment_maps:Dg,lights_fragment_end:Ng,lightprobes_pars_fragment:Ug,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:kg,map_fragment:zg,map_pars_fragment:Hg,map_particle_fragment:Gg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Xg,morphcolor_vertex:jg,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:$g,normal_fragment_maps:Kg,normal_pars_fragment:Qg,normal_pars_vertex:ex,normal_vertex:tx,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:sx,iridescence_pars_fragment:ax,opaque_fragment:ox,packing:lx,premultiplied_alpha_fragment:cx,project_vertex:ux,dithering_fragment:fx,dithering_pars_fragment:hx,roughnessmap_fragment:dx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:xx,shadowmask_pars_fragment:_x,skinbase_vertex:yx,skinning_pars_vertex:vx,skinning_vertex:Sx,skinnormal_vertex:Mx,specularmap_fragment:wx,specularmap_pars_fragment:bx,tonemapping_fragment:Ax,tonemapping_pars_fragment:Tx,transmission_fragment:Ex,transmission_pars_fragment:Cx,uv_pars_fragment:Rx,uv_pars_vertex:Px,uv_vertex:Lx,worldpos_vertex:Ix,background_vert:Dx,background_frag:Nx,backgroundCube_vert:Ux,backgroundCube_frag:Fx,cube_vert:Ox,cube_frag:Bx,depth_vert:kx,depth_frag:zx,distance_vert:Hx,distance_frag:Gx,equirect_vert:Vx,equirect_frag:Wx,linedashed_vert:qx,linedashed_frag:Xx,meshbasic_vert:jx,meshbasic_frag:Yx,meshlambert_vert:Zx,meshlambert_frag:Jx,meshmatcap_vert:$x,meshmatcap_frag:Kx,meshnormal_vert:Qx,meshnormal_frag:e_,meshphong_vert:t_,meshphong_frag:n_,meshphysical_vert:i_,meshphysical_frag:r_,meshtoon_vert:s_,meshtoon_frag:a_,points_vert:o_,points_frag:l_,shadow_vert:c_,shadow_frag:u_,sprite_vert:f_,sprite_frag:h_},ge={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Vn={basic:{uniforms:zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:zt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:zt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new je(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:zt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:zt([ge.points,ge.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:zt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:zt([ge.common,ge.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:zt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:zt([ge.sprite,ge.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:zt([ge.common,ge.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:zt([ge.lights,ge.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Vn.physical={uniforms:zt([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Uo={r:0,b:0,g:0},d_=new at,Ed=new Ne;Ed.set(-1,0,0,0,1,0,0,0,1);function p_(i,e,t,n,r,s){let a=new je(0),o=r===!0?0:1,c,l,u=null,f=0,h=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let w=_.backgroundBlurriness>0;b=e.get(b,w)}return b}function g(_){let b=!1,w=d(_);w===null?m(a,o):w&&w.isColor&&(m(w,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,b){let w=d(b);w&&w.isCubeTexture?(l===void 0&&(l=new sn(new bi(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Yi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d_.makeRotationFromEuler(b.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ed),l.material.toneMapped=We.getTransfer(w.colorSpace)!==tt,(u!==w||f!==w.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new sn(new Vi(2,2),new _n({name:"BackgroundMaterial",uniforms:Yi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=We.getTransfer(w.colorSpace)!==tt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,b){_.getRGB(Uo,Ec(i)),t.buffers.color.setClear(Uo.r,Uo.g,Uo.b,b,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:g,addToRenderList:y,dispose:p}}function m_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(P,D,z,L,H){let q=!1,G=f(P,L,z,D);s!==G&&(s=G,l(s.object)),q=d(P,L,z,H),q&&g(P,L,z,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,w(P,D,z,L),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function f(P,D,z,L){let H=L.wireframe===!0,q=n[D.id];q===void 0&&(q={},n[D.id]=q);let G=P.isInstancedMesh===!0?P.id:0,te=q[G];te===void 0&&(te={},q[G]=te);let V=te[z.id];V===void 0&&(V={},te[z.id]=V);let K=V[H];return K===void 0&&(K=h(c()),V[H]=K),K}function h(P){let D=[],z=[],L=[];for(let H=0;H<t;H++)D[H]=0,z[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:L,object:P,attributes:{},index:null}}function d(P,D,z,L){let H=s.attributes,q=D.attributes,G=0,te=z.getAttributes();for(let V in te)if(te[V].location>=0){let ee=H[V],_e=q[V];if(_e===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(_e=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(_e=P.instanceColor)),ee===void 0||ee.attribute!==_e||_e&&ee.data!==_e.data)return!0;G++}return s.attributesNum!==G||s.index!==L}function g(P,D,z,L){let H={},q=D.attributes,G=0,te=z.getAttributes();for(let V in te)if(te[V].location>=0){let ee=q[V];ee===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor));let _e={};_e.attribute=ee,ee&&ee.data&&(_e.data=ee.data),H[V]=_e,G++}s.attributes=H,s.attributesNum=G,s.index=L}function y(){let P=s.newAttributes;for(let D=0,z=P.length;D<z;D++)P[D]=0}function m(P){p(P,0)}function p(P,D){let z=s.newAttributes,L=s.enabledAttributes,H=s.attributeDivisors;z[P]=1,L[P]===0&&(i.enableVertexAttribArray(P),L[P]=1),H[P]!==D&&(i.vertexAttribDivisor(P,D),H[P]=D)}function _(){let P=s.newAttributes,D=s.enabledAttributes;for(let z=0,L=D.length;z<L;z++)D[z]!==P[z]&&(i.disableVertexAttribArray(z),D[z]=0)}function b(P,D,z,L,H,q,G){G===!0?i.vertexAttribIPointer(P,D,z,H,q):i.vertexAttribPointer(P,D,z,L,H,q)}function w(P,D,z,L){y();let H=L.attributes,q=z.getAttributes(),G=D.defaultAttributeValues;for(let te in q){let V=q[te];if(V.location>=0){let K=H[te];if(K===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let ee=K.normalized,_e=K.itemSize,be=e.get(K);if(be===void 0)continue;let j=be.buffer,oe=be.type,ye=be.bytesPerElement,Ae=oe===i.INT||oe===i.UNSIGNED_INT||K.gpuType===Ka;if(K.isInterleavedBufferAttribute){let de=K.data,Ie=de.isInterleavedBuffer===!0?de.stride:de.itemSize,gt=K.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ce=0;Ce<V.locationSize;Ce++)p(V.location+Ce,de.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ce=0;Ce<V.locationSize;Ce++)m(V.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ce=0;Ce<V.locationSize;Ce++)b(V.location+Ce,_e/V.locationSize,oe,ee,Ie*ye,(gt+_e/V.locationSize*Ce)*ye,Ae)}else{if(K.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)p(V.location+de,K.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let de=0;de<V.locationSize;de++)m(V.location+de);i.bindBuffer(i.ARRAY_BUFFER,j);for(let de=0;de<V.locationSize;de++)b(V.location+de,_e/V.locationSize,oe,ee,_e*ye,_e/V.locationSize*de*ye,Ae)}}else if(G!==void 0){let ee=G[te];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(V.location,ee);break;case 3:i.vertexAttrib3fv(V.location,ee);break;case 4:i.vertexAttrib4fv(V.location,ee);break;default:i.vertexAttrib1fv(V.location,ee)}}}}_()}function A(){N();for(let P in n){let D=n[P];for(let z in D){let L=D[z];for(let H in L){let q=L[H];for(let G in q)u(q[G].object),delete q[G];delete L[H]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;let D=n[P.id];for(let z in D){let L=D[z];for(let H in L){let q=L[H];for(let G in q)u(q[G].object),delete q[G];delete L[H]}}delete n[P.id]}function x(P){for(let D in n){let z=n[D];for(let L in z){let H=z[L];if(H[P.id]===void 0)continue;let q=H[P.id];for(let G in q)u(q[G].object),delete q[G];delete H[P.id]}}}function M(P){for(let D in n){let z=n[D],L=P.isInstancedMesh===!0?P.id:0,H=z[L];if(H!==void 0){for(let q in H){let G=H[q];for(let te in G)u(G[te].object),delete G[te];delete H[q]}delete z[L],Object.keys(z).length===0&&delete n[D]}}}function N(){R(),a=!0,s!==r&&(s=r,l(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function g_(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function x_(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Rn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==on&&x!==En&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Le("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:w,maxSamples:A,samples:T}}function __(i){let e=this,t=null,n=0,r=!1,s=!1,a=new An,o=new Ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let _=s?0:n,b=_*4,w=p.clippingState||null;c.value=w,w=u(g,h,b,d);for(let A=0;A!==b;++A)w[A]=t[A];p.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=d+y*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,w=d;b!==y;++b,w+=4)a.copy(f[b]).applyMatrix4(_,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Ms=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new rs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new bi(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:Wi});s.uniforms.tEquirect.value=t;let a=new sn(r,s),o=t.minFilter;return t.minFilter===li&&(t.minFilter=Vt),new Sr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},sd=256,y_=3,v_=20,Cd=256,Rd=16,S_=3,M_=new B,w_=new je,Oo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new sn(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=M_}=s,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(w_));let m=new Sr(n,r,u);return m.position.copy(o),m.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sd,ed(e))}_fromTexture(e,t){e.mapping===Xi||e.mapping===br?this._setSize(e.image.length===0?sd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ad(e,!1,!1),n=Math.log2(e)-y_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ad(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Xi||e.mapping===br?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=od()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b_(),this._integrationMaterial=A_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Rd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-S_)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Cd*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=T_());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function ad(i,e,t){return new Ms(i,{minFilter:li,generateMipmaps:e,type:Cn,colorSpace:Zr,depthBuffer:t})}function ws(i,e,t){return new _n({name:i,uniforms:e,vertexShader:ke.cube_vert,fragmentShader:t,side:qt,blending:Wi,depthTest:!1,depthWrite:!1})}function b_(){return ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function A_(){return ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function T_(){return ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function od(){return ws("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ld(){return ws("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function E_(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Za||d===Ja)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new Ms(g.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",l),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,g=d===Za||d===Ja,y=d===Xi||d===br;if(g||y){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Oo(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return g&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new Oo(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===Za?h.mapping=Xi:d===Ja&&(h.mapping=br),h}function c(h){let d=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&d++;return d===g}function l(h){let d=h.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function C_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&jr("WebGLRenderer: "+n+" extension not supported."),r}}}function R_(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let y=s.get(g);y&&(e.remove(y),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function f(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=y!==null?y.array.length:m.array.length/3-1,b=m.count>=65535?ts:es,w=new b(Math.ceil(_/3)*6,1),A=w.array;if(y!==null){let x=y.array;p=y.version;for(let M=0,N=0;M<_;M+=3){let R=x[M+0],P=x[M+1],D=x[M+2];A[N++]=R,A[N++]=P,A[N++]=P,A[N++]=D,A[N++]=D,A[N++]=R}}else{p=m.version;for(let x=0,M=0;x<_;x+=3){let N=x+0,R=x+1,P=x+2;A[M++]=N,A[M++]=R,A[M++]=R,A[M++]=P,A[M++]=P,A[M++]=N}}w.version=p;let T=s.get(g);T&&e.remove(T),s.set(g,w)}function h(g){let y=s.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&f(g)}else f(g);return s.get(g)}function d(){for(let g in r){let y=r[g].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function P_(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,h){i.drawElements(n,h,s,f*a),t.update(h,n,1)}function l(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,d);let y=0;for(let m=0;m<d;m++)y+=h[m];t.update(y,n,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function L_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:De("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function I_(i,e,t){let n=new WeakMap,r=new pt;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let N=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),y===!0&&(b=3);let w=o.attributes.position.count*b,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*A*4*f),x=new Qr(T,w,A,f);x.type=En,x.needsUpdate=!0;let M=b*4;for(let R=0;R<f;R++){let P=m[R],D=p[R],z=_[R],L=w*A*4*R;for(let H=0;H<P.count;H++){let q=H*M;d===!0&&(r.fromBufferAttribute(P,H),T[L+q+0]=r.x,T[L+q+1]=r.y,T[L+q+2]=r.z,T[L+q+3]=0),g===!0&&(r.fromBufferAttribute(D,H),T[L+q+4]=r.x,T[L+q+5]=r.y,T[L+q+6]=r.z,T[L+q+7]=0),y===!0&&(r.fromBufferAttribute(z,H),T[L+q+8]=r.x,T[L+q+9]=r.y,T[L+q+10]=r.z,T[L+q+11]=z.itemSize===4?r.w:1)}}h={count:f,texture:x,size:new Xe(w,A)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function D_(i,e,t,n,r){let s=new WeakMap;function a(l){let u=r.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var N_={[sc]:"LINEAR_TONE_MAPPING",[ac]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[lc]:"ACES_FILMIC_TONE_MAPPING",[uc]:"AGX_TONE_MAPPING",[fc]:"NEUTRAL_TONE_MAPPING",[cc]:"CUSTOM_TONE_MAPPING"};function U_(i,e,t,n,r,s){let a=new Wt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new xn;u.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new kt([0,2,0,0,2,0],2));let f=new Ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new sn(u,f),d=new Bn(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,_=null,b=[],w=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),c!==null&&c.setSize(A,T);for(let x=0;x<b.length;x++){let M=b[x];M.setSize&&M.setSize(A,T)}},this.setEffects=function(A){b=A,w=b.length>0&&b[0].isRenderPass===!0;let T=a.width,x=a.height;b.length>0&&o===null&&(o=new Wt(T,x,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),c=new Wt(T,x,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let M=r===!0&&b.some(N=>N.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new oi(T,x),s===!0&&(l.format=ci,l.type=ji)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let N=0;N<b.length;N++){let R=b[N];R.setSize&&R.setSize(T,x),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(A,T){if(m||A.toneMapping===Hn&&b.length===0)return!1;if(_=T,T!==null){let x=T.width,M=T.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return w===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=Hn,!0},this.hasRenderPass=function(){return w},this.end=function(A,T){A.toneMapping=p,m=!0;let x=a,M=o;for(let N=0;N<b.length;N++){let R=b[N];R.enabled!==!1&&(R.render(A,M,x,T),R.needsSwap!==!1&&(x=M,M=M===o?c:o))}if(g!==A.outputColorSpace||y!==A.toneMapping){g=A.outputColorSpace,y=A.toneMapping,f.defines={},We.getTransfer(g)===tt&&(f.defines.SRGB_TRANSFER="");let N=N_[y];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(_),A.render(h,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Pd=new Zt,Ld=new oi(1,1),Id=new ss(1),Dd=new Qr,Nd=new Ea,Ud=new rs,cd=[],ud=[],fd=new Float32Array(16),hd=new Float32Array(9),dd=new Float32Array(4);function Er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=cd[r];if(s===void 0&&(s=new Float32Array(r),cd[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ko(i,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function F_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function z_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(bt(t,n))return;dd.set(n),i.uniformMatrix2fv(this.addr,!1,dd),At(t,n)}}function H_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(bt(t,n))return;hd.set(n),i.uniformMatrix3fv(this.addr,!1,hd),At(t,n)}}function G_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(bt(t,n))return;fd.set(n),i.uniformMatrix4fv(this.addr,!1,fd),At(t,n)}}function V_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function j_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function Z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function zo(i){return i.version===0&&(i.compareFunction=wc,i.needsUpdate=!0),i}function $_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=zo(Ld):s=Pd,t.setTexture2D(e||s,r)}function K_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Nd,r)}function Q_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=zo(Id):s=Ud,t.setTextureCube(e||s,r)}function e0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Dd,r)}function t0(i){switch(i){case 5126:return F_;case 35664:return O_;case 35665:return B_;case 35666:return k_;case 35674:return z_;case 35675:return H_;case 35676:return G_;case 5124:case 35670:return V_;case 35667:case 35671:return W_;case 35668:case 35672:return q_;case 35669:case 35673:return X_;case 5125:return j_;case 36294:return Y_;case 36295:return Z_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return e0}}function n0(i,e){i.uniform1fv(this.addr,e)}function i0(i,e){let t=Er(e,this.size,2);i.uniform2fv(this.addr,t)}function r0(i,e){let t=Er(e,this.size,3);i.uniform3fv(this.addr,t)}function s0(i,e){let t=Er(e,this.size,4);i.uniform4fv(this.addr,t)}function a0(i,e){let t=Er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function o0(i,e){let t=Er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function l0(i,e){let t=Er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function c0(i,e){i.uniform1iv(this.addr,e)}function u0(i,e){i.uniform2iv(this.addr,e)}function f0(i,e){i.uniform3iv(this.addr,e)}function h0(i,e){i.uniform4iv(this.addr,e)}function d0(i,e){i.uniform1uiv(this.addr,e)}function p0(i,e){i.uniform2uiv(this.addr,e)}function m0(i,e){i.uniform3uiv(this.addr,e)}function g0(i,e){i.uniform4uiv(this.addr,e)}function x0(i,e,t){let n=this.cache,r=e.length,s=ko(t,r);bt(n,s)||(i.uniform1iv(this.addr,s),At(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=zo(Ld):a=Pd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function _0(i,e,t){let n=this.cache,r=e.length,s=ko(t,r);bt(n,s)||(i.uniform1iv(this.addr,s),At(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Nd,s[a])}function y0(i,e,t){let n=this.cache,r=e.length,s=ko(t,r);bt(n,s)||(i.uniform1iv(this.addr,s),At(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zo(Id):a=Ud;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function v0(i,e,t){let n=this.cache,r=e.length,s=ko(t,r);bt(n,s)||(i.uniform1iv(this.addr,s),At(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Dd,s[a])}function S0(i){switch(i){case 5126:return n0;case 35664:return i0;case 35665:return r0;case 35666:return s0;case 35674:return a0;case 35675:return o0;case 35676:return l0;case 5124:case 35670:return c0;case 35667:case 35671:return u0;case 35668:case 35672:return f0;case 35669:case 35673:return h0;case 5125:return d0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return v0}}var Dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=t0(t.type)}},Nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S0(t.type)}},Uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function pd(i,e){i.seq.push(e),i.map[e.id]=e}function M0(i,e,t){let n=i.name,r=n.length;for(Lc.lastIndex=0;;){let s=Lc.exec(n),a=Lc.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){pd(t,l===void 0?new Dc(o,i,e):new Nc(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Uc(o),pd(t,f)),t=f}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);M0(o,c,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function md(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var w0=37297,b0=0;function A0(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var gd=new Ne;function T0(i){We._getMatrix(gd,We.workingColorSpace,i);let e=`mat3( ${gd.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case Jr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+A0(i.getShaderSource(e),o)}else return s}function E0(i,e){let t=T0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C0={[sc]:"Linear",[ac]:"Reinhard",[oc]:"Cineon",[lc]:"ACESFilmic",[uc]:"AgX",[fc]:"Neutral",[cc]:"Custom"};function R0(i,e){let t=C0[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fo=new B;function P0(){We.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),e=Fo.y.toFixed(4),t=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function I0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function D0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ss(i){return i!==""}function _d(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fc(i){return i.replace(N0,U0)}function U0(i,e){let t=ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fc(t)}var F0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(i){return i.replace(F0,O0)}function O0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var B0={[us]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function k0(i){return B0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z0={[br]:"ENVMAP_MODE_REFRACTION"};function H0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":z0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G0={[rc]:"ENVMAP_BLENDING_MULTIPLY",[Bh]:"ENVMAP_BLENDING_MIX",[kh]:"ENVMAP_BLENDING_ADD"};function V0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":G0[i.combine]||"ENVMAP_BLENDING_NONE"}function W0(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=k0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=H0(t),f=V0(t),h=L0(t),d=I0(s),g=r.createProgram(),y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ss).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ss).join(`
`),m.length>0&&(m+=`
`)):(y=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),m=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?ke.tonemapping_pars_fragment:"",t.toneMapping!==Hn?R0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,E0("linearToOutputTexel",t.outputColorSpace),P0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ss).join(`
`)),a=Fc(a),a=_d(a,t),a=yd(a,t),o=Fc(o),o=_d(o,t),o=yd(o,t),a=vd(a),o=vd(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+y+a,b=p+m+o,w=md(r,r.VERTEX_SHADER,_),A=md(r,r.FRAGMENT_SHADER,b);r.attachShader(g,w),r.attachShader(g,A),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(R){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(g)||"",D=r.getShaderInfoLog(w)||"",z=r.getShaderInfoLog(A)||"",L=P.trim(),H=D.trim(),q=z.trim(),G=!0,te=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,w,A);else{let V=xd(r,w,"vertex"),K=xd(r,A,"fragment");De("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+V+`
`+K)}else L!==""?Le("WebGLProgram: Program Info Log:",L):(H===""||q==="")&&(te=!1);te&&(R.diagnostics={runnable:G,programLog:L,vertexShader:{log:H,prefix:y},fragmentShader:{log:q,prefix:m}})}r.deleteShader(w),r.deleteShader(A),x=new Tr(r,g),M=D0(r,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(g,w0)),N},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=A,this}var q0=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bc(e),t.set(e,n)),n}},Bc=class{constructor(e){this.id=q0++,this.code=e,this.usedTimes=0}};function X0(i){return i===Ci||i===xs||i===_s}function j0(i,e,t,n,r,s){let a=new xr,o=new Oc,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,M,N,R,P,D){let z=R.fog,L=P.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||H,q),te=h[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&Le("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ee=K!==void 0?K.length:0,_e=0;L.morphAttributes.position!==void 0&&(_e=1),L.morphAttributes.normal!==void 0&&(_e=2),L.morphAttributes.color!==void 0&&(_e=3);let be,j,oe,ye;if(te){let me=Vn[te];be=me.vertexShader,j=me.fragmentShader}else{be=x.vertexShader,j=x.fragmentShader;let me=o.getVertexShaderStage(x),nt=o.getFragmentShaderStage(x);o.update(x,me,nt),oe=me.id,ye=nt.id}let Ae=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ie=P.isInstancedMesh===!0,gt=P.isBatchedMesh===!0,Ce=!!x.map,Ze=!!x.matcap,Qe=!!G,He=Qe&&G.isPMREMTexture===!0,Lt=!!x.aoMap,Mt=!!x.lightMap,Xt=!!x.bumpMap&&x.wireframe===!1,ft=!!x.normalMap,Pn=!!x.displacementMap,Et=!!x.emissiveMap,cn=!!x.metalnessMap,un=!!x.roughnessMap,fn=x.anisotropy>0,U=x.clearcoat>0,hn=x.diffuseRoughness>0,lt=x.dispersion>0,ct=x.retroreflectivity>0,pe=x.iridescence>0,wt=x.sheen>0,Re=x.transmission>0,Ue=fn&&!!x.anisotropyMap,E=U&&!!x.clearcoatMap,v=U&&!!x.clearcoatNormalMap,O=U&&!!x.clearcoatRoughnessMap,ne=hn&&!!x.diffuseRoughnessMap,Q=pe&&!!x.iridescenceMap,se=pe&&!!x.iridescenceThicknessMap,fe=wt&&!!x.sheenColorMap,Y=wt&&!!x.sheenRoughnessMap,Z=!!x.specularMap,le=!!x.specularColorMap,C=!!x.specularIntensityMap,J=Re&&!!x.transmissionMap,X=Re&&!!x.thicknessMap,ce=!!x.gradientMap,re=!!x.alphaMap,ae=x.alphaTest>0,Te=!!x.alphaHash,Be=!!x.extensions,ie=Hn;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Ee=He?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Oe={shaderID:te,shaderType:x.type,shaderName:x.name,vertexShader:be,fragmentShader:j,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:gt,batchingColor:gt&&P._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&P.instanceColor!==null,instancingMorph:Ie&&P.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:Ze,envMap:Qe,envMapMode:Qe&&G.mapping,envMapPMREM:He,envMapMaxLod:He?Ee.length-1:null,envMapSize:He?Ee[0].width:null,aoMap:Lt,lightMap:Mt,bumpMap:Xt,normalMap:ft,displacementMap:Pn,emissiveMap:Et,normalMapObjectSpace:ft&&x.normalMapType===Gh,normalMapTangentSpace:ft&&x.normalMapType===vc,packedNormalMap:ft&&x.normalMapType===vc&&X0(x.normalMap.format),metalnessMap:cn,roughnessMap:un,anisotropy:fn,anisotropyMap:Ue,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:hn,diffuseRoughnessMap:ne,dispersion:lt,retroreflection:ct,iridescence:pe,iridescenceMap:Q,iridescenceThicknessMap:se,sheen:wt,sheenColorMap:fe,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:le,specularIntensityMap:C,transmission:Re,transmissionMap:J,thicknessMap:X,gradientMap:ce,opaque:x.transparent===!1&&x.blending===wr&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:ae,alphaHash:Te,combine:x.combine,mapUv:Ce&&d(x.map.channel),aoMapUv:Lt&&d(x.aoMap.channel),lightMapUv:Mt&&d(x.lightMap.channel),bumpMapUv:Xt&&d(x.bumpMap.channel),normalMapUv:ft&&d(x.normalMap.channel),displacementMapUv:Pn&&d(x.displacementMap.channel),emissiveMapUv:Et&&d(x.emissiveMap.channel),metalnessMapUv:cn&&d(x.metalnessMap.channel),roughnessMapUv:un&&d(x.roughnessMap.channel),anisotropyMapUv:Ue&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:se&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(x.sheenRoughnessMap.channel),specularMapUv:Z&&d(x.specularMap.channel),specularColorMapUv:le&&d(x.specularColorMap.channel),specularIntensityMapUv:C&&d(x.specularIntensityMap.channel),transmissionMapUv:J&&d(x.transmissionMap.channel),thicknessMapUv:X&&d(x.thicknessMap.channel),alphaMapUv:re&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ft||fn),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Ce||re),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&ft===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:de,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:_e,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(me=>me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&We.getTransfer(x.map.colorSpace)===tt,decodeVideoTextureEmissive:Et&&x.emissiveMap.isVideoTexture===!0&&We.getTransfer(x.emissiveMap.colorSpace)===tt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===zn,flipSided:x.side===qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Be&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&x.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function y(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)M.push(N),M.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(M,x),p(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=h[x.type],N;if(M){let R=Vn[M];N=nd.clone(R.uniforms)}else N=x.uniforms;return N}function b(x,M){let N=u.get(M);return N!==void 0?++N.usedTimes:(N=new W0(i,M,x,r),l.push(N),u.set(M,N)),N}function w(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:b,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:T}}function Y0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Z0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Md(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,g,y,m,p){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:g,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:p},i[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=g,_.materialVariant=a(h),_.groupOrder=y,_.renderOrder=h.renderOrder,_.z=m,_.group=p),e++,_}function c(h,d,g,y,m,p,_){_.reversedDepth===!0&&(m=-m);let b=o(h,d,g,y,m,p);g.transmission>0?n.push(b):g.transparent===!0?r.push(b):t.push(b)}function l(h,d,g,y,m,p){let _=o(h,d,g,y,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?r.unshift(_):t.unshift(_)}function u(h,d){t.length>1&&t.sort(h||Z0),n.length>1&&n.sort(d||Md),r.length>1&&r.sort(d||Md)}function f(){for(let h=e,d=i.length;h<d;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:f,sort:u}}function J0(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new wd,i.set(n,[a])):r>=s.length?(a=new wd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function $0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new je};break;case"SpotLight":t={position:new B,direction:new B,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function K0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Q0=0;function e1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t1(i){let e=new $0,t=K0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let r=new B,s=new at,a=new at;function o(l){let u=0,f=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,_=0,b=0,w=0,A=0,T=0,x=0,M=0,N=0,R=0;l.sort(e1);for(let D=0,z=l.length;D<z;D++){let L=l[D],H=L.color,q=L.intensity,G=L.distance,te=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ci?te=L.shadow.map.texture:te=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=H.r*q,f+=H.g*q,h+=H.b*q;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],q);R++}else if(L.isSunLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,ee=t.get(L);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=te;let _e=K.getViewportCount();for(let be=0;be<_e;be++)n.sunShadowMatrix[y+be]=K.getMatrix(be),n.sunShadowCascade[y+be]=K._cascadeData[be];y+=_e,g++}n.sun[d]=V,d++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,ee=t.get(L);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=te,n.directionalShadowMatrix[m]=L.shadow.matrix,A++}n.directional[m]=V,m++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(H).multiplyScalar(q),V.distance=G,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[_]=V;let K=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,K.updateMatrices(L),L.castShadow&&N++),n.spotLightMatrix[_]=K.matrix,L.castShadow){let ee=t.get(L);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=te,x++}_++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(H).multiplyScalar(q),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=V,b++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let K=L.shadow,ee=t.get(L);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,ee.shadowCameraNear=K.camera.near,ee.shadowCameraFar=K.camera.far,n.pointShadow[p]=ee,n.pointShadowMap[p]=te,n.pointShadowMatrix[p]=L.shadow.matrix,T++}n.point[p]=V,p++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(q),V.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[w]=V,w++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==_||P.rectAreaLength!==b||P.hemiLength!==w||P.numSunShadows!==g||P.numDirectionalShadows!==A||P.numPointShadows!==T||P.numSpotShadows!==x||P.numSpotMaps!==M||P.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=b,n.point.length=p,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-N,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=R,P.sunLength=d,P.directionalLength=m,P.pointLength=p,P.spotLength=_,P.rectAreaLength=b,P.hemiLength=w,P.numSunShadows=g,P.numDirectionalShadows=A,P.numPointShadows=T,P.numSpotShadows=x,P.numSpotMaps=M,P.numLightProbes=R,n.version=Q0++)}function c(l,u){let f=0,h=0,d=0,g=0,y=0,m=0,p=u.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){let w=l[_];if(w.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),f++}else if(w.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),h++}else if(w.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),g++}else if(w.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),a.identity(),s.copy(w.matrixWorld),s.premultiply(p),a.extractRotation(s),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),d++}else if(w.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function bd(i){let e=new t1(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function n1(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new bd(i),e.set(r,[o])):s>=a.length?(o=new bd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,s1=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],a1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Ad=new at,vs=new B,Ic=new B;function o1(i,e,t){let n=new Gi,r=new Xe,s=new Xe,a=new pt,o=new Fa,c=new Oa,l={},u=t.maxTextureSize,f={[kn]:qt,[qt]:kn,[zn]:zn},h=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:i1,fragmentShader:r1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new xn;g.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new sn(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=us;let p=this.type;this.render=function(T,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===yh&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=us);let N=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Wi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=p!==this.type;z&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(H=>H.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,H=T.length;L<H;L++){let q=T[L],G=q.shadow;if(G===void 0){Le("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let te=G.getFrameExtents();r.multiply(te),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/te.x),r.x=s.x*te.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/te.y),r.y=s.y*te.y,G.mapSize.y=s.y));let V=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Mr){if(q.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Wt(r.x,r.y,{format:Ci,type:Cn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new oi(r.x,r.y,En),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=si,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=vt,G.map.depthTexture.magFilter=vt}else q.isPointLight?(G.map=new Ms(r.x),G.map.depthTexture=new ss(r.x,Tn)):(G.map=new Wt(r.x,r.y),G.map.depthTexture=new oi(r.x,r.y,Tn)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=si,this.type===us?(G.map.depthTexture.compareFunction=V?Mc:Sc,G.map.depthTexture.minFilter=Vt,G.map.depthTexture.magFilter=Vt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=vt,G.map.depthTexture.magFilter=vt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,M);let ee=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let _e=0;_e<K;_e++){let be=G.getCamera(_e);if(q.isPointLight){let j=G.camera,oe=G.matrix,ye=q.distance||j.far;ye!==j.far&&(j.far=ye,j.updateProjectionMatrix()),vs.setFromMatrixPosition(q.matrixWorld),j.position.copy(vs),Ic.copy(j.position),Ic.add(s1[_e]),j.up.copy(a1[_e]),j.lookAt(Ic),j.updateMatrixWorld(),oe.makeTranslation(-vs.x,-vs.y,-vs.z),Ad.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ad,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(G.map),i.clear());let j=G.getViewport(_e);a.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),D.viewport(a)}n=G.getFrustum(_e),w(x,M,be,q,ee,this.type)}G.isPointLightShadow!==!0&&this.type===Mr&&_(G,M),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(N,R,P)};function _(T,x){let M=e.update(y);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Wt(r.x,r.y,{format:Ci,type:Cn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,M,h,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,M,d,y,null)}function b(T,x,M,N){let R=null,P=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)R=P;else if(R=M.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=R.uuid,z=x.uuid,L=l[D];L===void 0&&(L={},l[D]=L);let H=L[z];H===void 0&&(H=R.clone(),L[z]=H,x.addEventListener("dispose",A)),R=H}if(R.visible=x.visible,R.wireframe=x.wireframe,N===Mr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=M}return R}function w(T,x,M,N,R,P){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===Mr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let L=e.update(T),H=T.material;if(Array.isArray(H)){let q=L.groups;for(let G=0,te=q.length;G<te;G++){let V=q[G],K=H[V.materialIndex];if(K&&K.visible){let ee=b(T,K,N,P);T.onBeforeShadow(i,T,x,M,L,ee,V),i.renderBufferDirect(M,null,L,ee,T,V),T.onAfterShadow(i,T,x,M,L,ee,V)}}}else if(H.visible){let q=b(T,H,N,P);T.onBeforeShadow(i,T,x,M,L,q,null),i.renderBufferDirect(M,null,L,q,T,null),T.onAfterShadow(i,T,x,M,L,q,null)}}let z=T.children;for(let L=0,H=z.length;L<H;L++)w(z[L],x,M,N,R,P)}function A(T){T.target.removeEventListener("dispose",A);for(let M in l){let N=l[M],R=T.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function l1(i,e){function t(){let C=!1,J=new pt,X=null,ce=new pt(0,0,0,0);return{setMask:function(re){X!==re&&!C&&(i.colorMask(re,re,re,re),X=re)},setLocked:function(re){C=re},setClear:function(re,ae,Te,Be,ie){ie===!0&&(re*=Be,ae*=Be,Te*=Be),J.set(re,ae,Te,Be),ce.equals(J)===!1&&(i.clearColor(re,ae,Te,Be),ce.copy(J))},reset:function(){C=!1,X=null,ce.set(-1,0,0,0)}}}function n(){let C=!1,J=!1,X=null,ce=null,re=null;return{setReversed:function(ae){if(J!==ae){let Te=e.get("EXT_clip_control");ae?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),J=ae;let Be=re;re=null,this.setClear(Be)}},getReversed:function(){return J},setTest:function(ae){ae?de(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(ae){X!==ae&&!C&&(i.depthMask(ae),X=ae)},setFunc:function(ae){if(J&&(ae=Qh[ae]),ce!==ae){switch(ae){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case _a:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=ae}},setLocked:function(ae){C=ae},setClear:function(ae){re!==ae&&(re=ae,J&&(ae=1-ae),i.clearDepth(ae))},reset:function(){C=!1,X=null,ce=null,re=null,J=!1}}}function r(){let C=!1,J=null,X=null,ce=null,re=null,ae=null,Te=null,Be=null,ie=null;return{setTest:function(Ee){C||(Ee?de(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(Ee){J!==Ee&&!C&&(i.stencilMask(Ee),J=Ee)},setFunc:function(Ee,Oe,me){(X!==Ee||ce!==Oe||re!==me)&&(i.stencilFunc(Ee,Oe,me),X=Ee,ce=Oe,re=me)},setOp:function(Ee,Oe,me){(ae!==Ee||Te!==Oe||Be!==me)&&(i.stencilOp(Ee,Oe,me),ae=Ee,Te=Oe,Be=me)},setLocked:function(Ee){C=Ee},setClear:function(Ee){ie!==Ee&&(i.clearStencil(Ee),ie=Ee)},reset:function(){C=!1,J=null,X=null,ce=null,re=null,ae=null,Te=null,Be=null,ie=null}}}let s=new t,a=new n,o=new r,c={},l=new WeakMap,u={},f={},h={},d=new WeakMap,g=[],y=null,m=!1,p=null,_=null,b=null,w=null,A=null,T=null,x=null,M=new je(0,0,0),N=0,R=!1,P=null,D=null,z=null,L=null,H=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,te=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=te>=1):V.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=te>=2);let K=null,ee={},_e=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),j=new pt().fromArray(_e),oe=new pt().fromArray(be);function ye(C,J,X,ce){let re=new Uint8Array(4),ae=i.createTexture();i.bindTexture(C,ae),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<X;Te++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(J+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return ae}let Ae={};Ae[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(pr),Xt(!1),ft(Ql),de(i.CULL_FACE),Lt(Wi);function de(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Ie(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function gt(C,J){return h[C]!==J?(i.bindFramebuffer(C,J),h[C]=J,C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=J),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Ce(C,J){let X=g,ce=!1;if(C){X=d.get(J),X===void 0&&(X=[],d.set(J,X));let re=C.textures;if(X.length!==re.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Te=re.length;ae<Te;ae++)X[ae]=i.COLOR_ATTACHMENT0+ae;X.length=re.length,ce=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,ce=!0);ce&&i.drawBuffers(X)}function Ze(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let Qe={[qi]:i.FUNC_ADD,[Sh]:i.FUNC_SUBTRACT,[Mh]:i.FUNC_REVERSE_SUBTRACT};Qe[wh]=i.MIN,Qe[bh]=i.MAX;let He={[Ah]:i.ZERO,[Th]:i.ONE,[Eh]:i.SRC_COLOR,[nc]:i.SRC_ALPHA,[Dh]:i.SRC_ALPHA_SATURATE,[Lh]:i.DST_COLOR,[Rh]:i.DST_ALPHA,[Ch]:i.ONE_MINUS_SRC_COLOR,[ic]:i.ONE_MINUS_SRC_ALPHA,[Ih]:i.ONE_MINUS_DST_COLOR,[Ph]:i.ONE_MINUS_DST_ALPHA,[Nh]:i.CONSTANT_COLOR,[Uh]:i.ONE_MINUS_CONSTANT_COLOR,[Fh]:i.CONSTANT_ALPHA,[Oh]:i.ONE_MINUS_CONSTANT_ALPHA};function Lt(C,J,X,ce,re,ae,Te,Be,ie,Ee){if(C===Wi){m===!0&&(Ie(i.BLEND),m=!1);return}if(m===!1&&(de(i.BLEND),m=!0),C!==vh){if(C!==p||Ee!==R){if((_!==qi||A!==qi)&&(i.blendEquation(i.FUNC_ADD),_=qi,A=qi),Ee)switch(C){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.ONE,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:De("WebGLState: Invalid blending: ",C);break}else switch(C){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ec:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",C);break}b=null,w=null,T=null,x=null,M.set(0,0,0),N=0,p=C,R=Ee}return}re=re||J,ae=ae||X,Te=Te||ce,(J!==_||re!==A)&&(i.blendEquationSeparate(Qe[J],Qe[re]),_=J,A=re),(X!==b||ce!==w||ae!==T||Te!==x)&&(i.blendFuncSeparate(He[X],He[ce],He[ae],He[Te]),b=X,w=ce,T=ae,x=Te),(Be.equals(M)===!1||ie!==N)&&(i.blendColor(Be.r,Be.g,Be.b,ie),M.copy(Be),N=ie),p=C,R=!1}function Mt(C,J){C.side===zn?Ie(i.CULL_FACE):de(i.CULL_FACE);let X=C.side===qt;J&&(X=!X),Xt(X),C.blending===wr&&C.transparent===!1?Lt(Wi):Lt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),s.setMask(C.colorWrite);let ce=C.stencilWrite;o.setTest(ce),ce&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Et(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(C){P!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),P=C)}function ft(C){C!==xh?(de(i.CULL_FACE),C!==D&&(C===Ql?i.cullFace(i.BACK):C===_h?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),D=C}function Pn(C){C!==z&&(G&&i.lineWidth(C),z=C)}function Et(C,J,X){C?(de(i.POLYGON_OFFSET_FILL),(L!==J||H!==X)&&(L=J,H=X,a.getReversed()&&(J=-J,X=-X),i.polygonOffset(J,X))):Ie(i.POLYGON_OFFSET_FILL)}function cn(C){C?de(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function un(C){C===void 0&&(C=i.TEXTURE0+q-1),K!==C&&(i.activeTexture(C),K=C)}function fn(C,J,X){X===void 0&&(K===null?X=i.TEXTURE0+q-1:X=K);let ce=ee[X];ce===void 0&&(ce={type:void 0,texture:void 0},ee[X]=ce),(ce.type!==C||ce.texture!==J)&&(K!==X&&(i.activeTexture(X),K=X),i.bindTexture(C,J||Ae[C]),ce.type=C,ce.texture=J)}function U(){let C=ee[K];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function hn(){try{i.compressedTexImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function ct(){try{i.texSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function pe(){try{i.texSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function Ue(){try{i.texStorage2D(...arguments)}catch(C){De("WebGLState:",C)}}function E(){try{i.texStorage3D(...arguments)}catch(C){De("WebGLState:",C)}}function v(){try{i.texImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function O(){try{i.texImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function ne(C){return f[C]!==void 0?f[C]:i.getParameter(C)}function Q(C,J){f[C]!==J&&(i.pixelStorei(C,J),f[C]=J)}function se(C){j.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),j.copy(C))}function fe(C){oe.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),oe.copy(C))}function Y(C,J){let X=l.get(J);X===void 0&&(X=new WeakMap,l.set(J,X));let ce=X.get(C);ce===void 0&&(ce=i.getUniformBlockIndex(J,C.name),i.uniformBlockBinding(J,ce,ce),X.set(C,ce))}function Z(C,J,X){let re=l.get(J).get(C);c[re]!==X&&(i.bindBufferBase(i.UNIFORM_BUFFER,re,X),c[re]=X)}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},K=null,ee={},h={},c={},d=new WeakMap,g=[],y=null,m=!1,p=null,_=null,b=null,w=null,A=null,T=null,x=null,M=new je(0,0,0),N=0,R=!1,P=null,D=null,z=null,L=null,H=null,j.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:de,disable:Ie,bindFramebuffer:gt,drawBuffers:Ce,useProgram:Ze,setBlending:Lt,setMaterial:Mt,setFlipSided:Xt,setCullFace:ft,setLineWidth:Pn,setPolygonOffset:Et,setScissorTest:cn,activeTexture:un,bindTexture:fn,unbindTexture:U,compressedTexImage2D:hn,compressedTexImage3D:lt,texImage2D:v,texImage3D:O,pixelStorei:Q,getParameter:ne,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Ue,texStorage3D:E,texSubImage2D:ct,texSubImage3D:pe,compressedTexSubImage2D:wt,compressedTexSubImage3D:Re,scissor:se,viewport:fe,reset:le}}function c1(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,u=new WeakMap,f=new Set,h,d=new WeakMap,g=new Set,y=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,v){return m?new OffscreenCanvas(E,v):Kr("canvas")}function _(E,v,O){let ne=1,Q=Ue(E);if((Q.width>O||Q.height>O)&&(ne=O/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let se=Math.floor(ne*Q.width),fe=Math.floor(ne*Q.height);h===void 0&&(h=p(se,fe));let Y=v?p(se,fe):h;return Y.width=se,Y.height=fe,Y.getContext("2d").drawImage(E,0,0,se,fe),Le("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+se+"x"+fe+")."),Y}else return"data"in E&&Le("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function b(E){return E.generateMipmaps}function w(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,v,O,ne,Q,se=!1){if(E!==null){if(i[E]!==void 0)return i[E];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let fe;ne&&(fe=e.get("EXT_texture_norm16"),fe||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8),O===i.UNSIGNED_SHORT&&fe&&(Y=fe.R16_EXT),O===i.SHORT&&fe&&(Y=fe.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),v===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8),O===i.UNSIGNED_SHORT&&fe&&(Y=fe.RG16_EXT),O===i.SHORT&&fe&&(Y=fe.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&fe&&(Y=fe.RGB16_EXT),O===i.SHORT&&fe&&(Y=fe.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){let Z=se?Jr:We.getTransfer(Q);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=Z===tt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&fe&&(Y=fe.RGBA16_EXT),O===i.SHORT&&fe&&(Y=fe.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(E,v){let O;return E?v===null||v===Tn||v===ji?O=i.DEPTH24_STENCIL8:v===En?O=i.DEPTH32F_STENCIL8:v===Ar&&(O=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Tn||v===ji?O=i.DEPTH_COMPONENT24:v===En?O=i.DEPTH_COMPONENT32F:v===Ar&&(O=i.DEPTH_COMPONENT16),O}function M(E,v){return b(E)===!0||E.isFramebufferTexture&&E.minFilter!==vt&&E.minFilter!==Vt?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function N(E){let v=new WeakRef(E);n.get(E).__ref=v,g.add(v),y.register(E,v,v)}function R(E){let v=n.get(E).__ref;v!==void 0&&(g.delete(v),y.unregister(v))}function P(E){z(E.target)}function D(E){L(E.target)}function z(E){E.removeEventListener("dispose",P),R(E),q(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&f.delete(E)}function L(E){E.removeEventListener("dispose",D),R(E),te(E)}function H(){for(let E of g){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?L(v):z(v))}g.clear(),f.clear()}function q(E){let v=n.get(E);if(v.__webglInit===void 0)return;let O=E.source,ne=d.get(O);if(ne){let Q=ne[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(E),Object.keys(ne).length===0&&d.delete(O)}n.remove(E)}function G(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let O=E.source,ne=d.get(O);delete ne[v.__cacheKey],a.memory.textures--}function te(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let O=E.depthTexture;if(O&&O.renderTarget===E&&z(O),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let se=0;se<v.__webglFramebuffer[Q].length;se++)i.deleteFramebuffer(v.__webglFramebuffer[Q][se]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ne=E.textures;for(let Q=0,se=ne.length;Q<se;Q++){let fe=n.get(ne[Q]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(ne[Q])}n.remove(E)}let V=0;function K(){V=0}function ee(){return V}function _e(E){V=E}function be(){let E=V;return E>=r.maxTextures&&Le("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,E}function j(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function oe(E,v){let O=n.get(E);if(E.isVideoTexture&&wt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let ne=E.image;if(ne===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(O,E,v);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function ye(E,v){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Mt(O,E,v);return}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function Ae(E,v){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Mt(O,E,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function de(E,v){let O=n.get(E);if(E.version>0&&O.__version!==E.version){Xt(O,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let Ie={[Sa]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},gt={[vt]:i.NEAREST,[zh]:i.NEAREST_MIPMAP_NEAREST,[hs]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Ce={[Wh]:i.NEVER,[wc]:i.ALWAYS,[qh]:i.LESS,[Sc]:i.LEQUAL,[Xh]:i.EQUAL,[Mc]:i.GEQUAL,[jh]:i.GREATER,[Yh]:i.NOTEQUAL};function Ze(E,v){if(v.type===En&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Vt||v.magFilter===$a||v.magFilter===hs||v.magFilter===li||v.minFilter===Vt||v.minFilter===$a||v.minFilter===hs||v.minFilter===li)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Ie[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Ie[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Ie[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,gt[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,gt[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ce[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===vt||v.minFilter!==hs&&v.minFilter!==li||v.type===En&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Qe(E,v){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",P),N(v));let ne=v.source,Q=d.get(ne);Q===void 0&&(Q={},d.set(ne,Q));let se=j(v);if(se!==E.__cacheKey){Q[se]===void 0&&(Q[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[se].usedTimes++;let fe=Q[E.__cacheKey];fe!==void 0&&(Q[E.__cacheKey].usedTimes--,fe.usedTimes===0&&G(v)),E.__cacheKey=se,E.__webglTexture=Q[se].texture}return O}function He(E,v,O){return Math.floor(Math.floor(E/O)/v)}function Lt(E,v,O,ne){let se=E.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,ne,v.data);else{se.sort((C,J)=>C.start-J.start);let fe=0;for(let C=1;C<se.length;C++){let J=se[fe],X=se[C],ce=J.start+J.count,re=He(X.start,v.width,4),ae=He(J.start,v.width,4);X.start<=ce+1&&re===ae&&He(X.start+X.count-1,v.width,4)===re?J.count=Math.max(J.count,X.start+X.count-J.start):(++fe,se[fe]=X)}se.length=fe+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let C=0,J=se.length;C<J;C++){let X=se[C],ce=Math.floor(X.start/4),re=Math.ceil(X.count/4),ae=ce%v.width,Te=Math.floor(ce/v.width),Be=re,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,ae,Te,Be,ie,O,ne,v.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function Mt(E,v,O){let ne=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ne=i.TEXTURE_3D);let Q=Qe(E,v),se=v.source;t.bindTexture(ne,E.__webglTexture,i.TEXTURE0+O);let fe=n.get(se);if(se.version!==fe.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ie=We.getPrimaries(We.workingColorSpace),Ee=v.colorSpace===ui?null:We.getPrimaries(v.colorSpace),Oe=v.colorSpace===ui||ie===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=_(v.image,!1,r.maxTextureSize);Z=Re(v,Z);let le=s.convert(v.format,v.colorSpace),C=s.convert(v.type),J=T(v.internalFormat,le,C,v.normalized,v.colorSpace,v.isVideoTexture);Ze(ne,v);let X,ce=v.mipmaps,re=v.isVideoTexture!==!0,ae=fe.__version===void 0||Q===!0,Te=se.dataReady,Be=M(v,Z);if(v.isDepthTexture)J=x(v.format===ci,v.type),ae&&(re?t.texStorage2D(i.TEXTURE_2D,1,J,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,J,Z.width,Z.height,0,le,C,null));else if(v.isDataTexture)if(ce.length>0){re&&ae&&t.texStorage2D(i.TEXTURE_2D,Be,J,ce[0].width,ce[0].height);for(let ie=0,Ee=ce.length;ie<Ee;ie++)X=ce[ie],re?Te&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,X.width,X.height,le,C,X.data):t.texImage2D(i.TEXTURE_2D,ie,J,X.width,X.height,0,le,C,X.data);v.generateMipmaps=!1}else re?(ae&&t.texStorage2D(i.TEXTURE_2D,Be,J,Z.width,Z.height),Te&&Lt(v,Z,le,C)):t.texImage2D(i.TEXTURE_2D,0,J,Z.width,Z.height,0,le,C,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){re&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,J,ce[0].width,ce[0].height,Z.depth);for(let ie=0,Ee=ce.length;ie<Ee;ie++)if(X=ce[ie],v.format!==Rn)if(le!==null)if(re){if(Te)if(v.layerUpdates.size>0){let Oe=Pc(X.width,X.height,v.format,v.type);for(let me of v.layerUpdates){let nt=X.data.subarray(me*Oe/X.data.BYTES_PER_ELEMENT,(me+1)*Oe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,me,X.width,X.height,1,le,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,Z.depth,le,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,J,X.width,X.height,Z.depth,0,X.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,Z.depth,le,C,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,J,X.width,X.height,Z.depth,0,le,C,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{re&&ae&&t.texStorage2D(i.TEXTURE_2D,Be,J,ce[0].width,ce[0].height);for(let ie=0,Ee=ce.length;ie<Ee;ie++)X=ce[ie],v.format!==Rn?le!==null?re?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,X.width,X.height,le,X.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,J,X.width,X.height,0,X.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Te&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,X.width,X.height,le,C,X.data):t.texImage2D(i.TEXTURE_2D,ie,J,X.width,X.height,0,le,C,X.data)}else if(v.isDataArrayTexture)if(re){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,J,Z.width,Z.height,Z.depth),Te)if(v.layerUpdates.size>0){let ie=Pc(Z.width,Z.height,v.format,v.type);for(let Ee of v.layerUpdates){let Oe=Z.data.subarray(Ee*ie/Z.data.BYTES_PER_ELEMENT,(Ee+1)*ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ee,Z.width,Z.height,1,le,C,Oe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,le,C,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,Z.width,Z.height,Z.depth,0,le,C,Z.data);else if(v.isData3DTexture)re?(ae&&t.texStorage3D(i.TEXTURE_3D,Be,J,Z.width,Z.height,Z.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,le,C,Z.data)):t.texImage3D(i.TEXTURE_3D,0,J,Z.width,Z.height,Z.depth,0,le,C,Z.data);else if(v.isFramebufferTexture){if(ae)if(re)t.texStorage2D(i.TEXTURE_2D,Be,J,Z.width,Z.height);else{let ie=Z.width,Ee=Z.height;for(let Oe=0;Oe<Be;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,J,ie,Ee,0,le,C,null),ie>>=1,Ee>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let ie=i.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),Z.parentNode!==ie){ie.appendChild(Z),f.add(v),ie.onpaint=Ee=>{let Oe=Ee.changedElements;for(let me of f)Oe.includes(me.image)&&(me.needsUpdate=!0)},ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Oe=i.RGBA,me=i.RGBA,nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Oe,me,nt,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(re&&ae){let ie=Ue(ce[0]);t.texStorage2D(i.TEXTURE_2D,Be,J,ie.width,ie.height)}for(let ie=0,Ee=ce.length;ie<Ee;ie++)X=ce[ie],re?Te&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,le,C,X):t.texImage2D(i.TEXTURE_2D,ie,J,le,C,X);v.generateMipmaps=!1}else if(re){if(ae){let ie=Ue(Z);t.texStorage2D(i.TEXTURE_2D,Be,J,ie.width,ie.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,C,Z)}else t.texImage2D(i.TEXTURE_2D,0,J,le,C,Z);b(v)&&v.mipmapsAutoUpdate===!0&&w(ne),fe.__version=se.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Xt(E,v,O){if(v.image.length!==6)return;let ne=Qe(E,v),Q=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);let se=n.get(Q);if(Q.version!==se.__version||ne===!0){t.activeTexture(i.TEXTURE0+O);let fe=We.getPrimaries(We.workingColorSpace),Y=v.colorSpace===ui?null:We.getPrimaries(v.colorSpace),Z=v.colorSpace===ui||fe===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let le=v.isCompressedTexture||v.image[0].isCompressedTexture,C=v.image[0]&&v.image[0].isDataTexture,J=[];for(let me=0;me<6;me++)!le&&!C?J[me]=_(v.image[me],!0,r.maxCubemapSize):J[me]=C?v.image[me].image:v.image[me],J[me]=Re(v,J[me]);let X=J[0],ce=s.convert(v.format,v.colorSpace),re=s.convert(v.type),ae=T(v.internalFormat,ce,re,v.normalized,v.colorSpace),Te=v.isVideoTexture!==!0,Be=se.__version===void 0||ne===!0,ie=Q.dataReady,Ee=M(v,X);Ze(i.TEXTURE_CUBE_MAP,v);let Oe;if(v.isDepthTexture){if(ae=x(v.format===ci,v.type),Be)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ae,X.width,X.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ae,X.width,X.height,0,ce,re,null)}else if(le){Te&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,ae,X.width,X.height);for(let me=0;me<6;me++){Oe=J[me].mipmaps;for(let nt=0;nt<Oe.length;nt++){let Ct=Oe[nt];v.format!==Rn?ce!==null?Te?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt,0,0,Ct.width,Ct.height,ce,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt,ae,Ct.width,Ct.height,0,Ct.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt,0,0,Ct.width,Ct.height,ce,re,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt,ae,Ct.width,Ct.height,0,ce,re,Ct.data)}}}else{if(Oe=v.mipmaps,Te&&Be){Oe.length>0&&Ee++;let me=Ue(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,ae,me.width,me.height)}for(let me=0;me<6;me++)if(C){Te?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,J[me].width,J[me].height,ce,re,J[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ae,J[me].width,J[me].height,0,ce,re,J[me].data);for(let nt=0;nt<Oe.length;nt++){let fi=Oe[nt].image[me].image;Te?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt+1,0,0,fi.width,fi.height,ce,re,fi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt+1,ae,fi.width,fi.height,0,ce,re,fi.data)}}else{Te?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ce,re,J[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ae,ce,re,J[me]);for(let nt=0;nt<Oe.length;nt++){let Ct=Oe[nt];Te?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt+1,0,0,ce,re,Ct.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt+1,ae,ce,re,Ct.image[me])}}}b(v)&&v.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),se.__version=Q.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ft(E,v,O,ne,Q,se){let fe=s.convert(O.format,O.colorSpace),Y=s.convert(O.type),Z=T(O.internalFormat,fe,Y,O.normalized,O.colorSpace),le=n.get(v),C=n.get(O);if(C.__renderTarget=v,!le.__hasExternalTextures){let J=Math.max(1,v.width>>se),X=Math.max(1,v.height>>se);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,se,Z,J,X,v.depth,0,fe,Y,null):t.texImage2D(Q,se,Z,J,X,0,fe,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),pe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,Q,C.__webglTexture,0,ct(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,Q,C.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(E,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let ne=v.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,se=x(v.stencilBuffer,Q),fe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(v),se,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(v),se,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,se,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,E)}else{let ne=v.textures;for(let Q=0;Q<ne.length;Q++){let se=ne[Q],fe=s.convert(se.format,se.colorSpace),Y=s.convert(se.type),Z=T(se.internalFormat,fe,Y,se.normalized,se.colorSpace);pe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(v),Z,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(v),Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(E,v,O){let ne=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(v.depthTexture);Q.__renderTarget=v;let se=ne?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||se.width!==v.width||se.height!==v.height)&&(se.width=v.width,se.height=v.height,v.depthTexture.needsUpdate=!0),ne?de(v.depthTexture,0):oe(v.depthTexture,0);let fe=Q.__webglTexture,Y=ct(v),Z=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,le=v.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===si)pe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,Z,fe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,le,Z,fe,0);else if(v.depthTexture.format===ci)pe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,Z,fe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,le,Z,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(E){let v=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let ne=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ne){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=ne}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let ne=0;ne<6;ne++)Et(v.__webglFramebuffer[ne],E,ne);else E.texture.mipmaps.length>0?Et(v.__webglFramebuffer[0],E,0):Et(v.__webglFramebuffer,E,0);else if(O){v.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ne]),v.__webglDepthbuffer[ne]===void 0)v.__webglDepthbuffer[ne]=i.createRenderbuffer(),Pn(v.__webglDepthbuffer[ne],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,se)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Pn(v.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function un(E,v,O){let ne=n.get(E);v!==void 0&&ft(ne.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&cn(E)}function fn(E){let v=E.texture,O=n.get(E),ne=n.get(v);E.addEventListener("dispose",D),N(E);let Q=E.textures,se=E.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=v.version,a.memory.textures++),se){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let Z=0;Z<v.mipmaps.length;Z++)O.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else O.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)O.__webglFramebuffer[Y]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(fe)for(let Y=0,Z=Q.length;Y<Z;Y++){let le=n.get(Q[Y]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&pe(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){let Z=Q[Y];O.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);let le=s.convert(Z.format,Z.colorSpace),C=s.convert(Z.type),J=T(Z.internalFormat,le,C,Z.normalized,Z.colorSpace,E.isXRRenderTarget===!0),X=ct(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,J,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Pn(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)ft(O.__webglFramebuffer[Y][Z],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else ft(O.__webglFramebuffer[Y],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(v)?w(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Y=0,Z=Q.length;Y<Z;Y++){let le=Q[Y],C=n.get(le),J=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,C.__webglTexture),Ze(J,le),ft(O.__webglFramebuffer,E,le,i.COLOR_ATTACHMENT0+Y,J,0),b(le)&&w(J)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Y=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ne.__webglTexture),Ze(Y,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)ft(O.__webglFramebuffer[Z],E,v,i.COLOR_ATTACHMENT0,Y,Z);else ft(O.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,Y,0);b(v)?w(Y):v.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&cn(E)}function U(E){let v=E.textures;for(let O=0,ne=v.length;O<ne;O++){let Q=v[O];if(b(Q)&&Q.mipmapsAutoUpdate===!0){let se=A(E),fe=n.get(Q).__webglTexture;t.bindTexture(se,fe),w(se),t.unbindTexture()}}}let hn=[];function lt(E){if(E.samples>0){if(pe(E)===!1){let v=E.textures,O=E.width,ne=E.height,Q=i.COLOR_BUFFER_BIT,se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(E),Y=v.length>1;if(Y)for(let le=0;le<v.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let le=0;le<v.length;le++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[le]);let C=n.get(v[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,O,ne,0,0,O,ne,Q,i.NEAREST),c===!0&&(hn.length=0,hn.push(i.COLOR_ATTACHMENT0+le),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&hn.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,hn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let le=0;le<v.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,fe.__webglColorRenderbuffer[le]);let C=n.get(v[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ct(E){return Math.min(r.maxSamples,E.samples)}function pe(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function wt(E){let v=a.render.frame;u.get(E)!==v&&(u.set(E,v),E.update())}function Re(E,v){let O=E.colorSpace,ne=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==Zr&&O!==ui&&(We.getTransfer(O)===tt?(ne!==Rn||Q!==on)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",O)),v}function Ue(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=be,this.resetTextureUnits=K,this.getTextureUnits=ee,this.setTextureUnits=_e,this.setTexture2D=oe,this.setTexture2DArray=ye,this.setTexture3D=Ae,this.setTextureCube=de,this.rebindTextures=un,this.setupRenderTarget=fn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=pe,this.dispose=H}function u1(i,e){function t(n,r=ui){let s,a=We.getTransfer(r);if(n===on)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dc)return i.BYTE;if(n===pc)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===Tn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===xc)return i.ALPHA;if(n===_c)return i.RGB;if(n===Rn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===to)return i.RED_INTEGER;if(n===Ci)return i.RG;if(n===no)return i.RG_INTEGER;if(n===io)return i.RGBA_INTEGER;if(n===ds||n===ps||n===ms||n===gs)if(a===tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ds)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ms)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ds)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ps)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ms)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ro||n===so||n===ao||n===oo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ro)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ao)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lo||n===co||n===uo||n===fo||n===ho||n===xs||n===po)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===lo||n===co)return a===tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===uo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===fo)return s.COMPRESSED_R11_EAC;if(n===ho)return s.COMPRESSED_SIGNED_R11_EAC;if(n===xs)return s.COMPRESSED_RG11_EAC;if(n===po)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mo||n===go||n===xo||n===_o||n===yo||n===vo||n===So||n===Mo||n===wo||n===bo||n===Ao||n===To||n===Eo||n===Co)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===mo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===go)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===To)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Co)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Po||n===Lo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ro)return a===tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Po)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Io||n===Do||n===_s||n===No)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Io)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Do)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_s)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===No)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var f1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new as(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _n({vertexShader:f1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends Fn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new kc,p={},_=t.getContextAttributes(),b=null,w=null,A=[],T=[],x=new Xe,M=null,N=null,R=new rn;R.viewport=new pt;let P=new rn;P.viewport=new pt;let D=[R,P],z=new Ya,L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let oe=A[j];return oe===void 0&&(oe=new _r,A[j]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(j){let oe=A[j];return oe===void 0&&(oe=new _r,A[j]=oe),oe.getGripSpace()},this.getHand=function(j){let oe=A[j];return oe===void 0&&(oe=new _r,A[j]=oe),oe.getHandSpace()};function q(j){let oe=T.indexOf(j.inputSource);if(oe===-1)return;let ye=A[oe];ye!==void 0&&(ye.update(j.inputSource,j.frame,l||a),ye.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",te);for(let j=0;j<A.length;j++){let oe=T[j];oe!==null&&(T[j]=null,A[j].disconnect(oe))}L=null,H=null,m.reset();for(let j in p)delete p[j];if(e.setRenderTarget(b),d=null,h=null,f=null,r=null,w=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),N!==null){let j=N.camera;j.fov=N.fov,j.zoom=N.zoom,j.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",G),r.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ae=null,de=null;_.depth&&(de=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=_.stencil?ci:si,Ae=_.stencil?ji:Tn);let Ie={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Ie),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Wt(h.textureWidth,h.textureHeight,{format:Rn,type:on,depthTexture:new oi(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Wt(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),be.setContext(r),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(j){for(let oe=0;oe<j.removed.length;oe++){let ye=j.removed[oe],Ae=T.indexOf(ye);Ae>=0&&(T[Ae]=null,A[Ae].disconnect(ye))}for(let oe=0;oe<j.added.length;oe++){let ye=j.added[oe],Ae=T.indexOf(ye);if(Ae===-1){for(let Ie=0;Ie<A.length;Ie++)if(Ie>=T.length){T.push(ye),Ae=Ie;break}else if(T[Ie]===null){T[Ie]=ye,Ae=Ie;break}if(Ae===-1)break}let de=A[Ae];de&&de.connect(ye)}}function V(j,oe){oe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(oe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let oe=j.near,ye=j.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),z.near=P.near=R.near=oe,z.far=P.far=R.far=ye,(L!==z.near||H!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,H=z.far),z.layers.mask=j.layers.mask|6,R.layers.mask=z.layers.mask&-5,P.layers.mask=z.layers.mask&-3;let Ae=j.parent,de=z.cameras;V(z,Ae);for(let Ie=0;Ie<de.length;Ie++)V(de[Ie],Ae);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&j.isPerspectiveCamera&&(N={camera:j,fov:j.fov,zoom:j.zoom}),K(j,z,Ae)};function K(j,oe,ye){ye===null?j.matrix.copy(oe.matrixWorld):(j.matrix.copy(ye.matrixWorld),j.matrix.invert(),j.matrix.multiply(oe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ba*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(j){c=j,h!==null&&(h.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(j){return p[j]};let ee=null;function _e(j,oe){if(u=oe.getViewerPose(l||a),g=oe,u!==null){let ye=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let Ae=!1;ye.length!==z.cameras.length&&(z.cameras.length=0,Ae=!0);for(let Ce=0;Ce<ye.length;Ce++){let Ze=ye[Ce],Qe=null;if(d!==null)Qe=d.getViewport(Ze);else{let Lt=f.getViewSubImage(h,Ze);Qe=Lt.viewport,Ce===0&&(e.setRenderTargetTextures(w,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(w))}let He=D[Ce];He===void 0&&(He=new rn,He.layers.enable(Ce),He.viewport=new pt,D[Ce]=He),He.matrix.fromArray(Ze.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Ze.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Ce===0&&(z.matrix.copy(He.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ae===!0&&z.cameras.push(He)}let de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ce=f.getDepthInformation(ye[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,r.renderState)}if(de&&de.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Ce=0;Ce<ye.length;Ce++){let Ze=ye[Ce].camera;if(Ze){let Qe=p[Ze];Qe||(Qe=new as,p[Ze]=Qe);let He=f.getCameraImage(Ze);Qe.sourceTexture=He}}}}for(let ye=0;ye<A.length;ye++){let Ae=T[ye],de=A[ye];Ae!==null&&de!==void 0&&de.update(Ae,oe,l||a)}ee&&ee(j,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let be=new Td;be.setAnimationLoop(_e),this.setAnimationLoop=function(j){ee=j},this.dispose=function(){}}},d1=new at,Fd=new Ne;Fd.set(-1,0,0,0,1,0,0,0,1);function p1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ec(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,b,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,w)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),y(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),b=_.envMap,w=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(d1.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function m1(i,e,t,n){let r={},s={};function a(_,b){let w=b.program;n.uniformBlockBinding(_,w,r[_.id])}function o(_,b){let w=r[_.id];w===void 0&&(g(_),w=c(_),r[_.id]=w,_.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(_,A);let T=e.render.frame;s[_.id]!==T&&(l(_),s[_.id]=T)}function c(_){let b=i.createBuffer(),w=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(_){let b=r[_.id],w=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,x=w.length;T<x;T++){let M=w[T];if(Array.isArray(M))for(let N=0,R=M.length;N<R;N++)u(M[N],T,N,A);else u(M,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,b,w,A){if(h(_,b,w,A)===!0){let T=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let N=0;N<x.length;N++){let R=x[N],P=y(R,!0);f(R,_.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function f(_,b,w){typeof _=="number"||typeof _=="boolean"?b[w]=_:_.isMatrix3?(b[w]=_.elements[0],b[w+1]=_.elements[1],b[w+2]=_.elements[2],b[w+3]=0,b[w+4]=_.elements[3],b[w+5]=_.elements[4],b[w+6]=_.elements[5],b[w+7]=0,b[w+8]=_.elements[6],b[w+9]=_.elements[7],b[w+10]=_.elements[8],b[w+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-w),w):_.toArray(b,w)}function h(_,b,w,A){let T=_.value,x=b+"_"+w;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let M=A[x],N=!1;for(let R=0;R<T.length;R++)d(T[R],M,R)===!0&&(N=!0);return N}return d(T,A,x)}function d(_,b,w){if(b[w]===void 0)return typeof _=="number"||typeof _=="boolean"?b[w]=_:ArrayBuffer.isView(_)?b[w]=_.slice():b[w]=_.clone(),!0;{let A=b[w];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return b[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let b=_.uniforms,w=0,A=16;for(let x=0,M=b.length;x<M;x++){let N=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,P=N.length;R<P;R++){let D=N[R],z=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(b[x])||Array.isArray(D.value),H=w;for(let G=0,te=z.length;G<te;G++){let V=z[G],K=y(V,L),ee=w%A,_e=ee%K.boundary,be=ee+_e;w+=_e,be!==0&&A-be<K.storage&&(w+=A-be),G===0&&(H=w),w+=K.storage}let q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((w-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let T=w%A;return T>0&&(w+=A-T),_.__size=w,_.__cache={},this}function y(_,b){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(_){let b=_.target;b.removeEventListener("dispose",m),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:p}}var g1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function x1(){return Gn===null&&(Gn=new vr(g1,16,16,Ci,Cn),Gn.name="DFG_LUT",Gn.minFilter=Vt,Gn.magFilter=Vt,Gn.wrapS=Nn,Gn.wrapT=Nn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var Bo=class{constructor(e={}){let{canvas:t=Jh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=on}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=d,m=new Set([io,no,to]),p=new Set([on,Tn,Ar,ji,Qa,eo]),_=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},A=null,T=null,x=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,D=null,z=null,L=null,H=null;this._outputColorSpace=nn;let q=0,G=0,te=null,V=-1,K=null,ee=new pt,_e=new pt,be=null,j=new je(0),oe=0,ye=t.width,Ae=t.height,de=1,Ie=null,gt=null,Ce=new pt(0,0,ye,Ae),Ze=new pt(0,0,ye,Ae),Qe=!1,He=new Gi,Lt=new Ra,Mt=!1,Xt=!1,ft=new at,Pn=new B,Et=new pt,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},un=!1;function fn(){return te===null?de:1}let U=n;function hn(S,I){return t.getContext(S,I)}let lt,ct,pe,wt,Re,Ue,E,v,O,ne,Q,se,fe,Y,Z,le,C,J,X,ce,re,ae,Te;try{let S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",me,!1),U===null){let I="webgl2";if(U=hn(I,S),U===null)throw hn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(S){throw t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),De("WebGLRenderer: "+S.message),S}function Be(){lt=new C_(U),lt.init(),re=new u1(U,lt),ct=new x_(U,lt,e,re),pe=new l1(U,lt),ct.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),z=U.createFramebuffer(),L=U.createFramebuffer(),H=U.createFramebuffer(),wt=new L_(U),Re=new Y0,Ue=new c1(U,lt,pe,Re,ct,re,wt),E=new E_(R),v=new Dm(U),ae=new m_(U,v),O=new R_(U,v,wt,ae),ne=new D_(U,O,v,ae,wt),J=new I_(U,ct,Ue),Z=new __(Re),Q=new j0(R,E,lt,ct,ae,Z),se=new p1(R,Re),fe=new J0,Y=new n1(lt),C=new p_(R,E,pe,ne,g,c),le=new o1(R,ne,ct),Te=new m1(U,wt,ct,pe),X=new g_(U,lt,wt),ce=new P_(U,lt,wt),wt.programs=Q.programs,R.capabilities=ct,R.extensions=lt,R.properties=Re,R.renderLists=fe,R.shadowMap=le,R.state=pe,R.info=wt}y!==on&&(N=new U_(y,t.width,t.height,o,r,s));let ie=new zc(R,U);this.xr=ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=lt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=lt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(S){S!==void 0&&(de=S,this.setSize(ye,Ae,!1))},this.getSize=function(S){return S.set(ye,Ae)},this.setSize=function(S,I,W=!0){if(ie.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=S,Ae=I,t.width=Math.floor(S*de),t.height=Math.floor(I*de),W===!0&&(t.style.width=S+"px",t.style.height=I+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(ye*de,Ae*de).floor()},this.setDrawingBufferSize=function(S,I,W){ye=S,Ae=I,de=W,t.width=Math.floor(S*W),t.height=Math.floor(I*W),this.setViewport(0,0,S,I)},this.setEffects=function(S){if(y===on){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let I=0;I<S.length;I++)if(S[I].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ee)},this.getViewport=function(S){return S.copy(Ce)},this.setViewport=function(S,I,W,F){S.isVector4?Ce.set(S.x,S.y,S.z,S.w):Ce.set(S,I,W,F),pe.viewport(ee.copy(Ce).multiplyScalar(fn()).round())},this.getScissor=function(S){return S.copy(Ze)},this.setScissor=function(S,I,W,F){S.isVector4?Ze.set(S.x,S.y,S.z,S.w):Ze.set(S,I,W,F),pe.scissor(_e.copy(Ze).multiplyScalar(fn()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(S){pe.setScissorTest(Qe=S)},this.setOpaqueSort=function(S){Ie=S},this.setTransparentSort=function(S){gt=S},this.getClearColor=function(S){return S.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,W=!0){let F=0;if(S){let k=!1;if(te!==null){let he=te.texture.format;k=m.has(he)}if(k){let he=te.texture.type,ve=p.has(he),ue=C.getClearColor(),xe=C.getClearAlpha(),we=ue.r,Fe=ue.g,Ge=ue.b;ve?(_[0]=we,_[1]=Fe,_[2]=Ge,_[3]=xe,U.clearBufferuiv(U.COLOR,0,_)):(b[0]=we,b[1]=Fe,b[2]=Ge,b[3]=xe,U.clearBufferiv(U.COLOR,0,b))}else F|=U.COLOR_BUFFER_BIT}I&&(F|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(F|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&U.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),C.dispose(),fe.dispose(),Y.dispose(),Ue.dispose(),Re.dispose(),E.dispose(),ne.dispose(),O.dispose(),ae.dispose(),Te.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Wu),ie.removeEventListener("sessionend",qu),Pi.stop()};function Ee(S){S.preventDefault(),Ac("WebGLRenderer: Context Lost."),P=!0}function Oe(){Ac("WebGLRenderer: Context Restored."),P=!1;let S=wt.autoReset,I=le.enabled,W=le.autoUpdate,F=le.needsUpdate,k=le.type;Be(),wt.autoReset=S,le.enabled=I,le.autoUpdate=W,le.needsUpdate=F,le.type=k}function me(S){De("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function nt(S){let I=S.target;I.removeEventListener("dispose",nt),Ct(I)}function Ct(S){fi(S),Re.remove(S)}function fi(S){let I=Re.get(S).programs;I!==void 0&&(I.forEach(function(W){Q.releaseProgram(W)}),S.isShaderMaterial&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,W,F,k,he){I===null&&(I=cn);let ve=k.isMesh&&k.matrixWorld.determinantAffine()<0,ue=mp(S,I,W,F,k);pe.setMaterial(F,ve);let xe=W.index,we=1;if(F.wireframe===!0){if(xe=O.getWireframeAttribute(W),xe===void 0)return;we=2}let Fe=W.drawRange,Ge=W.attributes.position,Se=Fe.start*we,Ve=(Fe.start+Fe.count)*we;he!==null&&(Se=Math.max(Se,he.start*we),Ve=Math.min(Ve,(he.start+he.count)*we)),xe!==null?(Se=Math.max(Se,0),Ve=Math.min(Ve,xe.count)):Ge!=null&&(Se=Math.max(Se,0),Ve=Math.min(Ve,Ge.count));let _t=Ve-Se;if(_t<0||_t===1/0)return;ae.setup(k,F,ue,W,xe);let rt,it=X;if(xe!==null&&(rt=v.get(xe),it=ce,it.setIndex(rt)),k.isMesh)F.wireframe===!0?(pe.setLineWidth(F.wireframeLinewidth*fn()),it.setMode(U.LINES)):it.setMode(U.TRIANGLES);else if(k.isLine){let Nt=F.linewidth;Nt===void 0&&(Nt=1),pe.setLineWidth(Nt*fn()),k.isLineSegments?it.setMode(U.LINES):k.isLineLoop?it.setMode(U.LINE_LOOP):it.setMode(U.LINE_STRIP)}else k.isPoints?it.setMode(U.POINTS):k.isSprite&&it.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))it.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Nt=k._multiDrawStarts,Me=k._multiDrawCounts,Gt=k._multiDrawCount,Je=xe?v.get(xe).bytesPerElement:1,Li=Re.get(F).currentProgram.getUniforms();for(let Ut=0;Ut<Gt;Ut++)Li.setValue(U,"_gl_DrawID",Ut),it.render(Nt[Ut]/Je,Me[Ut])}else if(k.isInstancedMesh)it.renderInstances(Se,_t,k.count);else if(W.isInstancedBufferGeometry){let Nt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Me=Math.min(W.instanceCount,Nt);it.renderInstances(Se,_t,Me)}else it.render(Se,_t)};function Vu(S,I,W,F){D!==null&&S.isNodeMaterial&&D.setObject(F,S),Mt===!0&&Z.setState(S,W,!1),S.transparent===!0&&S.side===zn&&S.forceSinglePass===!1?(S.side=qt,S.needsUpdate=!0,Nr(S,I,F),S.side=kn,S.needsUpdate=!0,Nr(S,I,F),S.side=zn):Nr(S,I,F)}this.compile=function(S,I,W=null){W===null&&(W=S),D!==null&&D.renderStart(S,I,W),T=Y.get(W),T.init(I),M.push(T),W.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),S!==W&&S.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),Xt=this.localClippingEnabled,Mt=Z.init(this.clippingPlanes,Xt),Mt===!0&&Z.setGlobalState(this.clippingPlanes,I),D!==null&&le.render(T.state.shadowsArray,W,I);let F=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let he=k.material;if(he)if(Array.isArray(he))for(let ve=0;ve<he.length;ve++){let ue=he[ve];Vu(ue,W,I,k),F.add(ue)}else Vu(he,W,I,k),F.add(he)}),T=M.pop(),D!==null&&D.renderEnd(),F},this.compileAsync=function(S,I,W=null){let F=this.compile(S,I,W);return new Promise(k=>{function he(){if(F.forEach(function(ve){let xe=Re.get(ve).currentProgram;(xe===void 0||xe.isReady())&&F.delete(ve)}),F.size===0){k(S);return}setTimeout(he,10)}lt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let rl=null;function dp(S){rl&&rl(S)}function Wu(){Pi.stop()}function qu(){Pi.start()}let Pi=new Td;Pi.setAnimationLoop(dp),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(S){rl=S,ie.setAnimationLoop(S),S===null?Pi.stop():Pi.start()},ie.addEventListener("sessionstart",Wu),ie.addEventListener("sessionend",qu),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(S,I);let W=ie.enabled===!0&&ie.isPresenting===!0,F=N!==null&&(te===null||W)&&N.begin(R,te);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(I),I=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,I,te),T=Y.get(S,M.length),T.init(I),T.state.textureUnits=Ue.getTextureUnits(),M.push(T),ft.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Lt.setFromArrayCamera(I):He.setFromProjectionMatrix(ft,gn,I.reversedDepth),Xt=this.localClippingEnabled,Mt=Z.init(this.clippingPlanes,Xt),A=fe.get(S,x.length),A.init(),x.push(A),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let ve=R.xr.getDepthSensingMesh();ve!==null&&sl(ve,I,-1/0,R.sortObjects)}sl(S,I,0,R.sortObjects),A.finish(),D!==null&&D.updateLights(T.state.lightsArray),R.sortObjects===!0&&A.sort(Ie,gt),un=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,un&&C.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&Z.beginShadows();let k=T.state.shadowsArray;if(le.render(k,S,I),Mt===!0&&Z.endShadows(),(F&&N.hasRenderPass())===!1){let ve=A.opaque,ue=A.transmissive;if(T.setupLights(),I.isArrayCamera){let xe=I.cameras;if(ue.length>0)for(let we=0,Fe=xe.length;we<Fe;we++){let Ge=xe[we];ju(ve,ue,S,Ge)}un&&C.render(S);for(let we=0,Fe=xe.length;we<Fe;we++){let Ge=xe[we];Xu(A,S,Ge,Ge.viewport)}}else ue.length>0&&ju(ve,ue,S,I),un&&C.render(S),Xu(A,S,I)}te!==null&&G===0&&(Ue.updateMultisampleRenderTarget(te),Ue.updateRenderTargetMipmap(te)),F&&N.end(R),S.isScene===!0&&S.onAfterRender(R,S,I),ae.resetDefaultState(),V=-1,K=null,M.pop(),M.length>0?(T=M[M.length-1],Ue.setTextureUnits(T.state.textureUnits),Mt===!0&&Z.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,D!==null&&D.renderEnd()};function sl(S,I,W,F){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let ve=I.isArrayCamera?Lt:He;if(!S.frustumCulled||S.intersectsFrustum(ve)){F&&Et.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ft);let ue=ne.update(S),xe=S.material;xe.visible&&A.push(S,ue,xe,W,Et.z,null,I)}}else if(S.isMesh||S.isLine||S.isPoints){let ve=I.isArrayCamera?Lt:He;if(!S.frustumCulled||S.intersectsFrustum(ve)){let ue=ne.update(S),xe=S.material;if(F&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Et.copy(S.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Et.copy(ue.boundingSphere.center)),Et.applyMatrix4(S.matrixWorld).applyMatrix4(ft)),Array.isArray(xe)){let we=ue.groups;for(let Fe=0,Ge=we.length;Fe<Ge;Fe++){let Se=we[Fe],Ve=xe[Se.materialIndex];Ve&&Ve.visible&&A.push(S,ue,Ve,W,Et.z,Se,I)}}else xe.visible&&A.push(S,ue,xe,W,Et.z,null,I)}}}let he=S.children;for(let ve=0,ue=he.length;ve<ue;ve++)sl(he[ve],I,W,F)}function Xu(S,I,W,F){let{opaque:k,transmissive:he,transparent:ve}=S;T.setupLightsView(W),Mt===!0&&Z.setGlobalState(R.clippingPlanes,W),F&&pe.viewport(ee.copy(F)),k.length>0&&Is(k,I,W),he.length>0&&Is(he,I,W),ve.length>0&&Is(ve,I,W),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function ju(S,I,W,F){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[F.id]===void 0){let Se=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[F.id]=new Wt(1,1,{generateMipmaps:!0,type:Se?Cn:on,minFilter:li,samples:Math.max(4,ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let he=T.state.transmissionRenderTarget[F.id],ve=F.viewport||ee;he.setSize(ve.z*R.transmissionResolutionScale,ve.w*R.transmissionResolutionScale);let ue=R.getRenderTarget(),xe=R.getActiveCubeFace(),we=R.getActiveMipmapLevel();R.setRenderTarget(he),R.getClearColor(j),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),un&&C.render(W);let Fe=R.toneMapping;R.toneMapping=Hn;let Ge=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),T.setupLightsView(F),Mt===!0&&Z.setGlobalState(R.clippingPlanes,F),Is(S,W,F),Ue.updateMultisampleRenderTarget(he),Ue.updateRenderTargetMipmap(he),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ve=0,_t=I.length;Ve<_t;Ve++){let rt=I[Ve],{object:it,geometry:Nt,material:Me,group:Gt}=rt;if(Me.side===zn&&it.layers.test(F.layers)){let Je=Me.side;Me.side=qt,Me.needsUpdate=!0,Yu(it,W,F,Nt,Me,Gt),Me.side=Je,Me.needsUpdate=!0,Se=!0}}Se===!0&&(Ue.updateMultisampleRenderTarget(he),Ue.updateRenderTargetMipmap(he))}R.setRenderTarget(ue,xe,we),R.setClearColor(j,oe),Ge!==void 0&&(F.viewport=Ge),R.toneMapping=Fe}function Is(S,I,W){let F=I.isScene===!0?I.overrideMaterial:null;for(let k=0,he=S.length;k<he;k++){let ve=S[k],{object:ue,geometry:xe,group:we}=ve,Fe=ve.material;Fe.allowOverride===!0&&F!==null&&(Fe=F),ue.layers.test(W.layers)&&Yu(ue,I,W,xe,Fe,we)}}function Yu(S,I,W,F,k,he){D!==null&&k.isNodeMaterial&&D.setObject(S,k),S.onBeforeRender(R,I,W,F,k,he),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(R,I,W,F,S,he),k.transparent===!0&&k.side===zn&&k.forceSinglePass===!1?(k.side=qt,k.needsUpdate=!0,R.renderBufferDirect(W,I,F,k,S,he),k.side=kn,k.needsUpdate=!0,R.renderBufferDirect(W,I,F,k,S,he),k.side=zn):R.renderBufferDirect(W,I,F,k,S,he),S.onAfterRender(R,I,W,F,k,he)}function Zu(S){let I=0;for(let W of S)W.texture!==null&&I++;return I}function Nr(S,I,W){I.isScene!==!0&&(I=cn);let F=Re.get(S),k=T.state.lights,he=T.state.shadowsArray,ve=k.state.version,ue=Q.getParameters(S,k.state,he,I,W,T.state.lightProbeGridArray),xe=Q.getProgramCacheKey(ue),we=F.programs;F.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?I.environment:null,F.fog=I.fog;let Fe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;F.envMap=E.get(S.envMap||F.environment,Fe),F.envMapRotation=F.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,we===void 0&&(S.addEventListener("dispose",nt),we=new Map,F.programs=we,F.programVariants=new Map);let Ge=we.get(xe);if(Ge!==void 0){if(F.currentProgram===Ge&&F.lightsStateVersion===ve)return $u(S,ue),Ge}else ue.uniforms=Q.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,W,ue),S.onBeforeCompile(ue,R),Ge=Q.acquireProgram(ue,xe),we.set(xe,Ge),F.uniforms=ue.uniforms;let Se=F.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Se.clippingPlanes=Z.uniform),$u(S,ue),F.needsLights=xp(S),F.lightsStateVersion=ve,F.needsLights&&(Se.ambientLightColor.value=k.state.ambient,Se.lightProbe.value=k.state.probe,Se.sunLights.value=k.state.sun,Se.sunLightShadows.value=k.state.sunShadow,Se.directionalLights.value=k.state.directional,Se.directionalLightShadows.value=k.state.directionalShadow,Se.spotLights.value=k.state.spot,Se.spotLightShadows.value=k.state.spotShadow,Se.rectAreaLights.value=k.state.rectArea,Se.ltc_1.value=k.state.rectAreaLTC1,Se.ltc_2.value=k.state.rectAreaLTC2,Se.pointLights.value=k.state.point,Se.pointLightShadows.value=k.state.pointShadow,Se.hemisphereLights.value=k.state.hemi,Se.sunShadowMatrix.value=k.state.sunShadowMatrix,Se.sunShadowCascade.value=k.state.sunShadowCascade,Se.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Se.spotLightMatrix.value=k.state.spotLightMatrix,Se.spotLightMap.value=k.state.spotLightMap,Se.pointShadowMatrix.value=k.state.pointShadowMatrix),F.numLightProbeGrids=Zu(T.state.lightProbeGridArray),F.currentProgram=Ge,F.uniformsList=null,Ge}function pp(S,I,W,F,k){let he=Re.get(S),ve=he.currentProgram.id+","+F+","+k,ue=he.programVariants.get(ve);return ue===void 0?(ue=Nr(S,I,W),he.programVariants.set(ve,ue)):(he.currentProgram=ue,he.uniformsList=null,he.outputColorSpace=F,he.toneMapping=k),ue}function Ju(S){if(S.uniformsList===null){let I=S.currentProgram.getUniforms();S.uniformsList=Tr.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function $u(S,I){let W=Re.get(S);W.outputColorSpace=I.outputColorSpace,W.batching=I.batching,W.batchingColor=I.batchingColor,W.instancing=I.instancing,W.instancingColor=I.instancingColor,W.instancingMorph=I.instancingMorph,W.skinning=I.skinning,W.morphTargets=I.morphTargets,W.morphNormals=I.morphNormals,W.morphColors=I.morphColors,W.morphTargetsCount=I.morphTargetsCount,W.numClippingPlanes=I.numClippingPlanes,W.numIntersection=I.numClipIntersection,W.vertexAlphas=I.vertexAlphas,W.vertexTangents=I.vertexTangents,W.toneMapping=I.toneMapping}function mp(S,I,W,F,k){I.isScene!==!0&&(I=cn),Ue.resetTextureUnits();let he=I.fog,ve=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?I.environment:null,ue=te===null?R.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:We.workingColorSpace,xe=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,we=E.get(F.envMap||ve,xe),Fe=F.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ge=!!W.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Se=!!W.morphAttributes.position,Ve=!!W.morphAttributes.normal,_t=!!W.morphAttributes.color,rt=Hn;F.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(rt=R.toneMapping);let it=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Nt=it!==void 0?it.length:0,Me=Re.get(F),Gt=T.state.lights;if(Mt===!0&&(Xt===!0||S!==K)){let ht=S===K&&F.id===V;Z.setState(F,S,ht)}let Je=!1,Li=!1;F.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==Gt.state.version||k.isBatchedMesh&&Me.batching===!1||!k.isBatchedMesh&&Me.batching===!0||k.isBatchedMesh&&Me.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Me.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Me.instancing===!1||!k.isInstancedMesh&&Me.instancing===!0||k.isSkinnedMesh&&Me.skinning===!1||!k.isSkinnedMesh&&Me.skinning===!0||k.isInstancedMesh&&Me.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Me.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Me.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Me.instancingMorph===!1&&k.morphTexture!==null||Me.envMap!==we||F.fog===!0&&Me.fog!==he||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Z.numPlanes||Me.numIntersection!==Z.numIntersection)||Me.vertexAlphas!==Fe||Me.vertexTangents!==Ge||Me.morphTargets!==Se||Me.morphNormals!==Ve||Me.morphColors!==_t||Me.morphTargetsCount!==Nt||Me.numLightProbeGrids!==Zu(T.state.lightProbeGridArray)?Je=!0:(Me.outputColorSpace!==ue||Me.toneMapping!==rt)&&(Li=!0):(Je=!0,Me.__version=F.version);let Ut=Me.currentProgram;(Je===!0||Li===!0)&&(Ut=Li===!0?pp(F,I,k,ue,rt):Nr(F,I,k),D&&F.isNodeMaterial&&D.onUpdateProgram(F,Ut,Me));let Ds=!1,hi=!1,Ii=!1,Ye=Ut.getUniforms(),It=Me.uniforms;if(pe.useProgram(Ut.program)&&(Ds=!0,hi=!0,Ii=!0),F.id!==V&&(V=F.id,hi=!0),Ds||K!==S){pe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ye.setValue(U,"projectionMatrix",S.projectionMatrix),Ye.setValue(U,"viewMatrix",S.matrixWorldInverse);let Rt=Ye.map.cameraPosition;Rt!==void 0&&Rt.setValue(U,Pn.setFromMatrixPosition(S.matrixWorld)),ct.logarithmicDepthBuffer&&Ye.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Ye.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),K!==S&&(K=S,hi=!0,Ii=!0)}if(Me.needsLights&&(Gt.state.sunShadowMap.length>0&&Ye.setValue(U,"sunShadowMap",Gt.state.sunShadowMap,Ue),Gt.state.directionalShadowMap.length>0&&Ye.setValue(U,"directionalShadowMap",Gt.state.directionalShadowMap,Ue),Gt.state.spotShadowMap.length>0&&Ye.setValue(U,"spotShadowMap",Gt.state.spotShadowMap,Ue),Gt.state.pointShadowMap.length>0&&Ye.setValue(U,"pointShadowMap",Gt.state.pointShadowMap,Ue)),k.isSkinnedMesh){Ye.setOptional(U,k,"bindMatrix"),Ye.setOptional(U,k,"bindMatrixInverse");let ht=k.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),Ye.setValue(U,"boneTexture",ht.boneTexture,Ue))}k.isBatchedMesh&&(Ye.setOptional(U,k,"batchingTexture"),Ye.setValue(U,"batchingTexture",k._matricesTexture,Ue),Ye.setOptional(U,k,"batchingIdTexture"),Ye.setValue(U,"batchingIdTexture",k._indirectTexture,Ue),Ye.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&Ye.setValue(U,"batchingColorTexture",k._colorsTexture,Ue));let vn=W.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&J.update(k,W,Ut),(hi||Me.receiveShadow!==k.receiveShadow)&&(Me.receiveShadow=k.receiveShadow,Ye.setValue(U,"receiveShadow",k.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&I.environment!==null&&(It.envMapIntensity.value=I.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=x1()),hi){if(Ye.setValue(U,"toneMappingExposure",R.toneMappingExposure),Me.needsLights&&gp(It,Ii),he&&F.fog===!0&&se.refreshFogUniforms(It,he),se.refreshMaterialUniforms(It,F,de,Ae,T.state.transmissionRenderTarget[S.id]),Me.needsLights&&Me.numLightProbeGrids>0){let ht=w,Rt=0;for(let Yn of T.state.lightProbeGridArray)Yn.texture!==null&&(ht.textures[Rt]=Yn.texture,ht.min[Rt]=Yn.boundingBox.min,ht.max[Rt]=Yn.boundingBox.max,ht.resolution[Rt]=Yn.resolution,Rt++);for(let Yn in ht)ht[Yn].length=Rt;It.probesSH.value=ht.textures,It.probesMin.value=ht.min,It.probesMax.value=ht.max,It.probesResolution.value=ht.resolution}Tr.upload(U,Ju(Me),It,Ue)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Tr.upload(U,Ju(Me),It,Ue),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Ye.setValue(U,"center",k.center),Ye.setValue(U,"modelViewMatrix",k.modelViewMatrix),Ye.setValue(U,"normalMatrix",k.normalMatrix),Ye.setValue(U,"modelMatrix",k.matrixWorld),F.uniformsGroups!==void 0){let ht=F.uniformsGroups;for(let Rt=0,Yn=ht.length;Rt<Yn;Rt++){let Qu=ht[Rt];Te.update(Qu,Ut),Te.bind(Qu,Ut)}}return Ut}function gp(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.sunLights.needsUpdate=I,S.sunLightShadows.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function xp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(S,I,W){let F=Re.get(S);F.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Re.get(S.texture).__webglTexture=I,Re.get(S.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:W,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){let W=Re.get(S);W.__webglFramebuffer=I,W.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,W=0){te=S,q=I,G=W;let F=null,k=!1,he=!1;if(S){let ue=Re.get(S);if(ue.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(U.FRAMEBUFFER,ue.__webglFramebuffer),ee.copy(S.viewport),_e.copy(S.scissor),be=S.scissorTest,pe.viewport(ee),pe.scissor(_e),pe.setScissorTest(be),V=-1;return}else if(ue.__webglFramebuffer===void 0)Ue.setupRenderTarget(S);else if(ue.__hasExternalTextures)Ue.rebindTextures(S,Re.get(S.texture).__webglTexture,Re.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Fe=S.depthTexture;if(ue.__boundDepthTexture!==Fe){if(Fe!==null&&Re.has(Fe)&&(S.width!==Fe.image.width||S.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(S)}}let xe=S.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(he=!0);let we=Re.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(we[I])?F=we[I][W]:F=we[I],k=!0):S.samples>0&&Ue.useMultisampledRTT(S)===!1?F=Re.get(S).__webglMultisampledFramebuffer:Array.isArray(we)?F=we[W]:F=we,ee.copy(S.viewport),_e.copy(S.scissor),be=S.scissorTest}else ee.copy(Ce).multiplyScalar(de).floor(),_e.copy(Ze).multiplyScalar(de).floor(),be=Qe;if(W!==0&&(F=z),pe.bindFramebuffer(U.FRAMEBUFFER,F)&&pe.drawBuffers(S,F),pe.viewport(ee),pe.scissor(_e),pe.setScissorTest(be),k){let ue=Re.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,ue.__webglTexture,W)}else if(he){let ue=I;for(let xe=0;xe<S.textures.length;xe++){let we=Re.get(S.textures[xe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xe,we.__webglTexture,W,ue)}}else if(S!==null&&W!==0){let ue=Re.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ue.__webglTexture,W)}V=-1};function Ku(S){let I=Re.get(S);return(I.__readFormat!==S.format||I.__readType!==S.type)&&(I.__readFormat=S.format,I.__readType=S.type,I.__formatReadable=ct.textureFormatReadable(S.format),I.__typeReadable=ct.textureTypeReadable(S.type)),I}this.readRenderTargetPixels=function(S,I,W,F,k,he,ve,ue=0){if(!(S&&S.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ve!==void 0&&(xe=xe[ve],Array.isArray(xe)&&(xe=xe[0])),xe){pe.bindFramebuffer(U.FRAMEBUFFER,xe);try{let we=S.textures[ue],Fe=we.format,Ge=we.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ue);let Se=Ku(we);if(Se.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-F&&W>=0&&W<=S.height-k&&U.readPixels(I,W,F,k,re.convert(Fe),re.convert(Ge),he)}finally{let we=te!==null?Re.get(te).__webglFramebuffer:null;pe.bindFramebuffer(U.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(S,I,W,F,k,he,ve,ue=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ve!==void 0&&(xe=xe[ve],Array.isArray(xe)&&(xe=xe[0])),xe)if(I>=0&&I<=S.width-F&&W>=0&&W<=S.height-k){pe.bindFramebuffer(U.FRAMEBUFFER,xe);let we=S.textures[ue],Fe=we.format,Ge=we.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ue);let Se=Ku(we);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.bufferData(U.PIXEL_PACK_BUFFER,he.byteLength,U.STREAM_READ),U.readPixels(I,W,F,k,re.convert(Fe),re.convert(Ge),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let _t=te!==null?Re.get(te).__webglFramebuffer:null;pe.bindFramebuffer(U.FRAMEBUFFER,_t);let rt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Kh(U,rt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,he),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ve),U.deleteSync(rt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,W=0){let F=Math.pow(2,-W),k=Math.floor(S.image.width*F),he=Math.floor(S.image.height*F),ve=I!==null?I.x:0,ue=I!==null?I.y:0;Ue.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,ve,ue,k,he),pe.unbindTexture()},this.copyTextureToTexture=function(S,I,W=null,F=null,k=0,he=0){let ve,ue,xe,we,Fe,Ge,Se,Ve,_t,rt=S.isCompressedTexture?S.mipmaps[he]:S.image;if(W!==null)ve=W.max.x-W.min.x,ue=W.max.y-W.min.y,xe=W.isBox3?W.max.z-W.min.z:1,we=W.min.x,Fe=W.min.y,Ge=W.isBox3?W.min.z:0;else{let Ye=Math.pow(2,-k);ve=Math.floor(rt.width*Ye),ue=Math.floor(rt.height*Ye),S.isDataArrayTexture?xe=rt.depth:S.isData3DTexture?xe=Math.floor(rt.depth*Ye):xe=1,we=0,Fe=0,Ge=0}F!==null?(Se=F.x,Ve=F.y,_t=F.z):(Se=0,Ve=0,_t=0);let it=re.convert(I.format),Nt=re.convert(I.type),Me;I.isData3DTexture?(Ue.setTexture3D(I,0),Me=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ue.setTexture2DArray(I,0),Me=U.TEXTURE_2D_ARRAY):(Ue.setTexture2D(I,0),Me=U.TEXTURE_2D),pe.activeTexture(U.TEXTURE0),pe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),pe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),pe.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);let Gt=pe.getParameter(U.UNPACK_ROW_LENGTH),Je=pe.getParameter(U.UNPACK_IMAGE_HEIGHT),Li=pe.getParameter(U.UNPACK_SKIP_PIXELS),Ut=pe.getParameter(U.UNPACK_SKIP_ROWS),Ds=pe.getParameter(U.UNPACK_SKIP_IMAGES);pe.pixelStorei(U.UNPACK_ROW_LENGTH,rt.width),pe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,rt.height),pe.pixelStorei(U.UNPACK_SKIP_PIXELS,we),pe.pixelStorei(U.UNPACK_SKIP_ROWS,Fe),pe.pixelStorei(U.UNPACK_SKIP_IMAGES,Ge);let hi=S.isDataArrayTexture||S.isData3DTexture,Ii=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){let Ye=Re.get(S),It=Re.get(I),vn=Re.get(Ye.__renderTarget),ht=Re.get(It.__renderTarget);pe.bindFramebuffer(U.READ_FRAMEBUFFER,vn.__webglFramebuffer),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let Rt=0;Rt<xe;Rt++)hi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.get(S).__webglTexture,k,Ge+Rt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.get(I).__webglTexture,he,_t+Rt)),U.blitFramebuffer(we,Fe,we+ve,Fe+ue,Se,Ve,Se+ve,Ve+ue,U.DEPTH_BUFFER_BIT,U.NEAREST);pe.bindFramebuffer(U.READ_FRAMEBUFFER,null),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||Re.has(S)){let Ye=Re.get(S),It=Re.get(I);pe.bindFramebuffer(U.READ_FRAMEBUFFER,L),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let vn=0;vn<xe;vn++)hi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.__webglTexture,k,Ge+vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ye.__webglTexture,k),Ii?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.__webglTexture,he,_t+vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,It.__webglTexture,he),k!==0?U.blitFramebuffer(we,Fe,we+ve,Fe+ue,Se,Ve,Se+ve,Ve+ue,U.COLOR_BUFFER_BIT,U.NEAREST):Ii?U.copyTexSubImage3D(Me,he,Se,Ve,_t+vn,we,Fe,ve,ue):U.copyTexSubImage2D(Me,he,Se,Ve,we,Fe,ve,ue);pe.bindFramebuffer(U.READ_FRAMEBUFFER,null),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ii?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Me,he,Se,Ve,_t,ve,ue,xe,it,Nt,rt.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(Me,he,Se,Ve,_t,ve,ue,xe,it,rt.data):U.texSubImage3D(Me,he,Se,Ve,_t,ve,ue,xe,it,Nt,rt):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,he,Se,Ve,ve,ue,it,Nt,rt.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,he,Se,Ve,rt.width,rt.height,it,rt.data):U.texSubImage2D(U.TEXTURE_2D,he,Se,Ve,ve,ue,it,Nt,rt);pe.pixelStorei(U.UNPACK_ROW_LENGTH,Gt),pe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Je),pe.pixelStorei(U.UNPACK_SKIP_PIXELS,Li),pe.pixelStorei(U.UNPACK_SKIP_ROWS,Ut),pe.pixelStorei(U.UNPACK_SKIP_IMAGES,Ds),he===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(Me),pe.unbindTexture()},this.initRenderTarget=function(S){Re.get(S).__webglFramebuffer===void 0&&Ue.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ue.setTextureCube(S,0):S.isData3DTexture?Ue.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ue.setTexture2DArray(S,0):Ue.setTexture2D(S,0),pe.unbindTexture()},this.resetState=function(){q=0,G=0,te=null,pe.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};var Od=`
  varying vec2 vUV;
  varying vec3 normalView;
  varying vec3 local;
  void main() {
    vUV = uv;
    local = position;
    normalView = normalMatrix * normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,Bd=`
  uniform vec3 tint;
  uniform float intensity, highlight, energy, time, side;
  uniform vec2 cells;
  uniform sampler2D grid;
  varying vec2 vUV;
  varying vec3 normalView;
  varying vec3 local;
  void main() {
    vec2 uv = vUV;
    vec2 edge = min(uv, 1. - uv) / max(fwidth(uv), vec2(.00001));
    float dist = min(edge.x, edge.y);
    float outline = 1. - smoothstep(.0, 1.25, dist);
    if (side > .5) {
      vec2 longEdge = abs(local.z) > .499 ? vec2(1., 0.) : vec2(0., 1.);
      float shine = (.44 + .42 * abs(normalView.y)) + .12 * sin(uv.y * 46.);
      gl_FragColor = vec4(tint * (shine + energy * .47 + highlight * .5) + vec3(.1*outline),
        min(.99, (.70 + .25*outline)*intensity + .15*highlight));
      return;
    }
    vec2 pixel = uv * cells;
    vec2 index = floor(pixel);
    vec2 f = fract(pixel) - .5;
    vec4 datum = texture2D(grid, (index + .5) / cells);
    float strength = datum.r;
    float channel = datum.g;
    float rand = datum.b;
    float activeCell = datum.a;
    vec2 fw = min(fwidth(pixel), vec2(.9));
    float d = length(f * vec2(.93, 1.));
    float aa = max(fw.x, fw.y);
    float speck = 1. - smoothstep(.22 - aa*.34, .24 + aa*.43, d);
    float hot = smoothstep(.55, .97, strength);
    float glow = (.54 - d) * .52;
    float flicker = .90 + .1 * sin(time * 2.7 + rand * 82.);
    float light = (.15 + .83 * pow(strength, 1.6)) * flicker;
    float row = smoothstep(.48, .49, abs(f.y));
    float column = smoothstep(.47, .5, abs(f.x));
    float edgeLight = .16 * exp(-dist*.15);
    vec3 c = tint * (.075 + .12*strength + .06*channel + .03*(column+row) + edgeLight);
    c += tint * (speck + max(0., glow)) * light * 1.1;
    c += vec3(.5) * speck * hot * hot;
    c += (tint + .18) * outline * .91;
    c += (energy*.27 + highlight*.34) * (tint * (.44+speck) + vec3(.5*outline));
    c += activeCell * (.32+speck) * vec3(1., .86, .54);
    float alpha = (.7 + .14*strength + .16*outline) * intensity + .26 * highlight;
    gl_FragColor = vec4(c, min(.99, alpha));
  }
`,kd=`
  attribute vec4 color;
  attribute float moment;
  uniform float phase, playing, density, tracing;
  varying vec4 vColor;
  void main() {
    float current = playing * exp(-pow(abs(moment - phase)*23., 2.));
    vColor = vec4(color.rgb + .18 * current, color.a * density * (1. + current * 1.75));
    if (tracing > .5) {
      float trail = exp(-pow(abs(moment-phase+.024)*22.,2.));
      vColor = vec4(color.rgb+.38*current, color.a*density*(.47+trail*4.5));
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,zd=`
  varying vec4 vColor;
  void main() { gl_FragColor = vColor; }
`,Hd=`
  attribute vec4 color;
  attribute vec3 control1, control2, end;
  attribute vec3 finish;
  attribute vec4 motion;
  attribute vec2 rangeT;
  uniform float time, phase, playing, pScale, tracing;
  varying vec4 vColor;
  varying float isHalo;
  void main() {
    vec3 p = position;
    float power = color.a;
    vec3 shade = color.rgb;
    float size = motion.x;
    if (motion.y > 0.) {
      float t = fract(motion.z + time * motion.y);
      if (tracing > .5) {
        t = (phase-rangeT.x)/max(.00001,rangeT.y-rangeT.x);
        if (t < 0. || t > 1.) {gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
        power *= 1.25;
        size *= 1.65;
      }
      float u = 1. - t;
      p = u*u*u*position + 3.*u*u*t*control1 + 3.*t*t*u*control2 + t*t*t*end;
      float m = mix(rangeT.x, rangeT.y, t);
      float flash = playing * exp(-pow(abs(m-phase)*20., 2.));
      power *= (.64 + .34*sin(t*3.14159) + .8*flash);
      size *= 1. + .45*flash;
      shade = mix(shade, finish, t);
    } else {
      power *= .92+.08*sin(time * 1.9 + motion.z * 6.28);
    }
    isHalo = motion.w;
    vColor = vec4(shade, power);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
    gl_PointSize = max(1., size * pScale);
  }
`,Gd=`
  varying vec4 vColor;
  varying float isHalo;
  void main() {
    float r = length(gl_PointCoord-.5)*2.;
    if (r > 1.) discard;
    vec3 c = vColor.rgb;
    float a;
    if (isHalo > .5) {
      a = max(0., exp(-5.*r*r)-.007);
    } else {
      a = 1.-smoothstep(.22, 1., r);
      c += vec3(.48)*(1.-smoothstep(.0, .5, r));
    }
    gl_FragColor = vec4(c, a*vColor.a);
  }
`,Hc=`
  varying vec2 coord;
  void main() {
    coord = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,Vd=`
  varying vec2 coord;
  uniform sampler2D source;
  uniform vec2 pixel;
  uniform float first;
  vec3 tap(vec2 offset) {
    vec3 c = texture2D(source, coord+offset*pixel).rgb;
    return mix(c, c*c, first);
  }
  void main() {
    vec3 c = tap(vec2(0.))*.2;
    c += (tap(vec2(-1., -1.))+tap(vec2(1., -1.))+tap(vec2(-1.,1.))+tap(vec2(1.,1.)))*.13;
    c += (tap(vec2(2.,0.))+tap(vec2(-2.,0.))+tap(vec2(0.,-2.))+tap(vec2(0.,2.)))*.07;
    gl_FragColor = vec4(c, 1.);
  }
`,Wd=`
  varying vec2 coord;
  uniform sampler2D sharp, blur1, blur2, blur3;
  void main() {
    vec3 c = texture2D(sharp,coord).rgb;
    vec3 glow = texture2D(blur1,coord).rgb*.36
              + texture2D(blur2,coord).rgb*.54
              + texture2D(blur3,coord).rgb*.77;
    gl_FragColor = vec4(c + glow * (1.-.7*c), 1.);
  }
`;var Dt=i=>({value:i}),qd={transparent:!0,blending:fs,depthWrite:!1},bs=(i,e,t,n={})=>new _n({vertexShader:i,fragmentShader:e,uniforms:t,...n});function Xd(i){let e=new xn;for(let[t,[n,r]]of Object.entries(i))e.setAttribute(t,new kt(n,r));return e}function Gc(i,e){let t=1-e;return i.a.map((n,r)=>t**3*n+3*t*t*e*i.b[r]+3*t*e*e*i.c[r]+e**3*i.d[r])}function v1(i,e){let t=[],n=[],r=[],s=(l,u,f,h,d)=>{t.push(...f);for(let g=0;g<3;g++)n.push(h[g]*(1-u)+d[g]*u);n.push(l.alpha),r.push(l.t0*(1-u)+l.t1*u)};for(let l of i.cables){let u=Kn(l.from),f=Kn(l.to),h=Math.abs(l.d[0]-l.a[0])>.7?22:5,d=l.a;for(let g=1;g<=h;g++){let y=Gc(l,g/h);s(l,(g-1)/h,d,u,f),s(l,g/h,y,u,f),d=y}}let a=Xd({position:[t,3],color:[n,4],moment:[r,1]}),o=bs(kd,zd,e,qd),c=new ns(a,o);return c.renderOrder=1,c.frustumCulled=!1,c}function S1(i,e){let t=[],n=[],r=[],s=[],a=[],o=[],c=[],l=[];for(let d of i.cables){if(!d.spark)continue;let g=1.6+d.phase*97.56%1*2.8;for(let y of[0,1])t.push(...d.a),s.push(...d.b),a.push(...d.c),r.push(...d.d),o.push(...Kn(d.to)),n.push(...Kn(d.from),(.68+1.8*d.alpha)*(y?.26:1)),c.push(g*(y?4.5:1),d.speed,d.phase,y),l.push(d.t0,d.t1)}i.dots.forEach((d,g)=>{t.push(...d.p);for(let y of[s,a,r,o])y.push(0,0,0);n.push(...Kn(d.color),d.intensity),c.push(d.radius,0,g*.364%1,d.radius>10?1:0),l.push(0,0)});let u=Xd({position:[t,3],color:[n,4],end:[r,3],control1:[s,3],control2:[a,3],finish:[o,3],motion:[c,4],rangeT:[l,2]}),f=bs(Hd,Gd,e,qd),h=new is(u,f);return h.renderOrder=2,h.frustumCulled=!1,h}function M1({wires:i,lights:e,graph:t}){let n=i.geometry.attributes,r=e.geometry.attributes,s=n.position.array,a=n.color.array,o=0,c=0;for(let l of t.cables){let{a:u,b:f,c:h,d,gain:g}=l.pose,y=Math.abs(l.d[0]-l.a[0])>.7?22:5;for(let m=0;m<y*2;m++,o++){let p=(m+1>>1)/y,_=1-p,b=_*_*_,w=3*_*_*p,A=3*_*p*p,T=p*p*p;for(let x=0;x<3;x++)s[o*3+x]=b*u[x]+w*f[x]+A*h[x]+T*d[x];a[o*4+3]=l.alpha*g}if(l.spark)for(let m=0;m<2;m++,c++)r.position.setXYZ(c,...u),r.control1.setXYZ(c,...f),r.control2.setXYZ(c,...h),r.end.setXYZ(c,...d),r.color.setW(c,(.68+1.8*l.alpha)*(m?.26:1)*Math.min(1,g))}for(let l of t.dots)r.position.setXYZ(c,...l.pose.p),r.color.setW(c,l.intensity*l.pose.gain),c++;n.position.needsUpdate=n.color.needsUpdate=!0;for(let l of["position","control1","control2","end","color"])r[l].needsUpdate=!0}function w1(i,e){let t=new vr(new Uint8Array(i.rows*i.cols*4),i.cols,i.rows);t.magFilter=t.minFilter=vt,t.needsUpdate=!0;let n={tint:Dt(new B(...Kn(i.color))),intensity:Dt(i.opacity),cells:Dt(new Xe(i.cols,i.rows)),highlight:Dt(0),energy:Dt(0),time:e,grid:Dt(t)},r=l=>bs(Od,Bd,{...n,side:Dt(l)},{transparent:!0,depthWrite:!1,side:kn}),s=r(0),a=r(1),o=new bi;o.clearGroups(),o.addGroup(0,12,0),o.addGroup(12,24,1);let c=new sn(o,[s,a]);return c.scale.set(i.w,i.h,i.d),c.position.set(i.x,i.y,i.z),c.userData.part=i,{p:i,mesh:c,texture:t,uniforms:n}}function Vc(i,e,t,n){let r=If(i,e,t),s=i.rows*i.cols,a=i.src==="router"?new Set(e.layers[t-1].ids):null,o=0;for(let l of r)o+=Math.abs(l);let c=o/r.length||1;for(let l=0;l<s;l++){let u=r[Math.floor(l*r.length/s)],f=Math.abs(u)/c;n[l*4]=Math.min(255,(1-Math.exp(-f*.92))*255),n[l*4+1]=u>0?255:0,n[l*4+2]=(l*177+(i.layer??1)*29)%255,n[l*4+3]=a?.has(l)?255:0}}var Cr=class{constructor(e,t){this.webgl=new Bo({canvas:e,context:t,alpha:!1,antialias:!1}),this.webgl.setClearColor(0),this.scene=new yr,this.shared={time:Dt(0),phase:Dt(0),playing:Dt(0),tracing:Dt(0),density:Dt(1),pScale:Dt(1)},this.pick=new cs,this.meshes=[],this.resources=new Map,this.targets=Array.from({length:4},(r,s)=>new Wt(1,1,{depthBuffer:!1,samples:s===0?2:0})),this.postScene=new yr,this.postCamera=new Bn(-1,1,1,-1,0,1),this.soft=bs(Hc,Vd,{source:Dt(null),pixel:Dt(new Xe),first:Dt(0)});let n=Object.fromEntries(["sharp","blur1","blur2","blur3"].map((r,s)=>[r,Dt(this.targets[s].texture)]));this.finish=bs(Hc,Wd,n),this.screen=new sn(new Vi(2,2),this.finish),this.screen.frustumCulled=!1,this.postScene.add(this.screen)}release(e){let t=this.resources.get(e);for(let n of[...t.meshes,t.wires,t.lights]){n.geometry.dispose();for(let r of[].concat(n.material))r.dispose()}t.plates.forEach(n=>n.texture.dispose()),this.resources.delete(e)}clear(){for(let e of this.resources.keys())this.release(e);this.scene.clear()}load(...e){this.scene.clear(),this.groups=[],this.meshes=[];for(let t of e){if(!t)continue;if(!this.resources.has(t)){let r=t.plates.map(a=>w1(a,this.shared.time)),s=r.map(a=>a.mesh);this.resources.set(t,{graph:t,plates:r,meshes:s,wires:v1(t,this.shared),lights:S1(t,this.shared)})}let n=this.resources.get(t);this.groups.push(n),this.meshes.push(...n.meshes),this.scene.add(...n.meshes,n.wires,n.lights)}}size(e,t,n){this.dpr=n,this.width=e,this.height=t,this.webgl.setPixelRatio(n),this.webgl.setSize(e,t,!1);let r=Math.ceil(e*n),s=Math.ceil(t*n);this.targets.forEach((a,o)=>{let c=[1,2,5,12][o];a.setSize(Math.ceil(r/c),Math.ceil(s/c))})}select(e,t,n){return this.pick.setFromCamera({x:e,y:t},n),this.pick.intersectObjects(this.meshes,!1).find(r=>r.object.visible&&r.object.userData.part.pose.opacity>.15)?.object.userData.part}update(e,t,n,r){for(let{p:s,texture:a}of this.resources.get(e).plates)r&&!r.includes(s.layer)||(Vc(s,t,n,a.image.data),a.needsUpdate=!0)}draw(e,t){this.shared.time.value=t.time,this.shared.phase.value=t.phase,this.shared.playing.value=t.playing?1:0,this.shared.tracing.value=t.tracing?1:0,this.shared.pScale.value=this.dpr*ze(t.scale/47,.4,2.3),this.shared.density.value=ze(t.scale*this.dpr/46,.32,1.35);for(let r of this.groups){let{graph:s,plates:a,wires:o,lights:c}=r,l=s.mode==="model";o.visible=c.visible=s.visible,s.visible&&s.revision!==r.revision&&(M1(r),r.revision=s.revision);for(let{p:u,uniforms:f,mesh:h}of a){let{x:d,y:g,z:y,w:m,h:p,d:_,opacity:b}=u.pose;if(h.visible=s.visible&&b>.001,!h.visible)continue;let w=t.hover===u.id;h.position.set(d,g,y),h.scale.set(m,p,_);let A=l?u.layer===t.current:t.current&&Math.abs(u.t-t.phase)<.1;h.renderOrder=w?3:l&&A?1:0,f.intensity.value=(w?1:u.opacity)*b,f.highlight.value=(w?1:A?.82:0)*b,f.energy.value=l&&t.open>.5||!t.playing?0:Math.exp(-(((u.t-t.phase)*16)**2))*b}}let n=this.webgl;n.setRenderTarget(this.targets[0]),n.render(this.scene,e),this.screen.material=this.soft;for(let r=1;r<4;r++){let s=this.targets[r-1];this.soft.uniforms.source.value=s.texture,this.soft.uniforms.first.value=r===1?1:0,this.soft.uniforms.pixel.value.set(1.15/s.width,1.15/s.height),n.setRenderTarget(this.targets[r]),n.render(this.postScene,this.postCamera)}this.screen.material=this.finish,n.setRenderTarget(null),n.render(this.postScene,this.postCamera)}};var Rr=class{constructor(e){this.ctx=e.getContext("2d",{alpha:!1}),this.canvas=e,this.resources=new Map}load(...e){this.graphs=e.filter(Boolean),this.plates=this.graphs.flatMap(t=>{if(this.resources.has(t))return this.resources.get(t);let n=t.plates.map(r=>{let s=document.createElement("canvas");return s.width=r.cols*7,s.height=r.rows*7,{p:r,texture:s}});return this.resources.set(t,n),n})}size(e,t,n){this.w=e,this.h=t,this.dpr=n,this.canvas.width=e*n,this.canvas.height=t*n}update(e,t,n,r){for(let{p:s,texture:a}of this.resources.get(e)){if(r&&!r.includes(s.layer))continue;let o=new Uint8Array(s.rows*s.cols*4);Vc(s,t,n,o);let c=a.getContext("2d");c.globalAlpha=1,c.fillStyle="#030716",c.fillRect(0,0,a.width,a.height),c.fillStyle=s.color,c.globalAlpha=.13,c.fillRect(0,0,a.width,a.height);for(let l=0;l<o.length/4;l++)c.fillStyle=o[l*4+3]?"#ffdfaa":s.color,c.globalAlpha=.27+.73*o[l*4]/255,c.beginPath(),c.arc((l%s.cols+.5)*7,(Math.floor(l/s.cols)+.5)*7,2.25,0,2*Math.PI),c.fill()}}select(e,t){let n=[(e+1)*this.w*.5,(1-t)*this.h*.5];return this.plates.findLast(({path:s,p:a})=>a.pose.opacity>.15&&s&&this.ctx.isPointInPath(s,...n))?.p}draw(e,t){let n=this.ctx;n.setTransform(this.dpr,0,0,this.dpr,0,0);let r=new B,s=c=>(r.fromArray(c).project(e),[(r.x+1)*.5*this.w,(1-r.y)*.5*this.h,r.z]);n.globalAlpha=1,n.globalCompositeOperation="source-over",n.fillStyle="#000",n.fillRect(0,0,this.w,this.h);let a=(c,l,u,f)=>{let[h,d]=s(c);if(n.globalAlpha=Math.min(1,f),u>5){let g=n.createRadialGradient(h,d,0,h,d,u);g.addColorStop(0,l),g.addColorStop(1,l+"00"),n.fillStyle=g}else n.fillStyle=l;n.beginPath(),n.arc(h,d,u,0,2*Math.PI),n.fill()};n.globalCompositeOperation="lighter",n.lineWidth=.78;for(let c of this.graphs)if(c.visible)for(let l of c.cables){let{a:u,b:f,c:h,d,gain:g}=l.pose,[y,m]=s(u),[p,_]=s(d),[b,w]=s(f),[A,T]=s(h);n.strokeStyle=l.phase<.5?l.from:l.to;let x=t.phase>=l.t0&&t.phase<=l.t1;n.globalAlpha=Math.min(1,l.alpha*g*(t.tracing?x?3:.45:1.3)),n.beginPath(),n.moveTo(y,m),n.bezierCurveTo(b,w,A,T,p,_),n.stroke()}n.globalCompositeOperation="source-over";for(let c of this.plates){let{x:l,y:u,z:f,h,d}=c.p.pose;c.corners=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([g,y])=>s([l,u+y*h/2,f+g*d/2]))}let o=c=>c.id===t.hover?2:c.layer===t.current?1:0;this.plates.sort((c,l)=>o(c.p)-o(l.p)||l.corners[0][2]-c.corners[0][2]);for(let c of this.plates){let{p:l,corners:u,texture:f}=c;if(l.pose.opacity<.002)continue;let h=c.path=new Path2D;for(let[w,A]of u)h.lineTo(w,A);h.closePath();let d=l.id===t.hover||l.layer===t.current||!l.layer&&t.current&&Math.abs(l.t-t.phase)<.1,[[g,y],[m,p],,[_,b]]=u;n.save(),n.globalAlpha=(d?1:l.opacity*.9)*l.pose.opacity,n.transform((m-g)/f.width,(p-y)/f.width,(_-g)/f.height,(b-y)/f.height,g,y),n.drawImage(f,0,0),n.restore(),n.globalAlpha=(d?1:l.opacity)*l.pose.opacity,n.lineWidth=d?2:1.1,n.shadowColor=n.strokeStyle=l.color,n.shadowBlur=d?18:7,n.stroke(h)}n.shadowBlur=0,n.globalCompositeOperation="lighter";for(let c of this.graphs)if(c.visible){for(let l of c.dots)a(l.pose.p,l.color,l.radius/2,l.intensity*.7*l.pose.gain);for(let l of c.cables){if(!l.spark)continue;let u=t.tracing?(t.phase-l.t0)/(l.t1-l.t0):(l.phase+t.time*l.speed)%1;u>=0&&u<=1&&a(Gc(l.pose,u),u<.5?l.from:l.to,t.tracing?3:1.25,.82*Math.min(1,l.pose.gain))}}n.setTransform(1,0,0,1,0,0)}};var ut=i=>document.getElementById(i),As=ut("flight"),Wn=ut("flightScene"),jd=new B,Yd=i=>Math.sqrt(i.reduce((e,t)=>e+t*t,0)/i.length)||1,Ts=i=>pn(i).slice(0,18),Ho=class{constructor(e,t){this.advance=t,this.panY=0,this.onLayer=e;let n=Wn.getContext("webgl2",{alpha:!1,antialias:!1});for(this.renderer=n?new Cr(Wn,n):new Rr(Wn),this.camera=new Bn(-1,1,1,-1,.1,2400),this.blocks=new Map,this.phase=0,this.zoom=1,this.tracking=!0,this.freeView={zoom:0,panX:(xt(0)+xt(dt))/2,panY:0},ut("trackToken").onclick=()=>this.setTracking(!0),ut("freePan").onclick=()=>this.setTracking(!1),this.labels=[],this.packets=[ut("packet")];this.packets.length<4;){let r=ut("packet").cloneNode();r.removeAttribute("id"),r.className="agent-packet",ut("packet").after(r),this.packets.push(r)}this.play(!1),ut("playFlight").onclick=()=>{this.phase>=dt&&this.seek(0),this.play(!this.running)},ut("rewind").onclick=()=>this.seek(0),ut("backOp").onclick=()=>this.seek(yl.findLast(r=>r<this.phase-1e-4)??0),ut("nextOp").onclick=()=>this.seek(yl.find(r=>r>this.phase+1e-4)??dt),ut("progress").oninput=r=>this.seek(Number(r.target.value)),Wn.onpointerdown=r=>{!this.scale||!r.isPrimary||(Wn.setPointerCapture(r.pointerId),this.drag={x:r.clientX,y:r.clientY,focus:this.focus,pan:this.panY})},Wn.onpointermove=r=>{if(!(!Wn.hasPointerCapture(r.pointerId)||!this.drag)){if(this.tracking){if(Math.hypot(r.clientX-this.drag.x,r.clientY-this.drag.y)<3)return;this.setTracking(!1,!0)}this.panX=ze(this.drag.focus+(this.drag.x-r.clientX)/this.horizontal,xt(0),xt(dt)),this.panY=ze(this.drag.pan+(r.clientY-this.drag.y)/this.scale,-this.h*.4/this.scale,this.h*.4/this.scale),this.dirty=!0}},Wn.onwheel=r=>{r.preventDefault(),this.magnify(Math.exp(-r.deltaY*.002),r.offsetX)},new ResizeObserver(()=>this.dirty=!0).observe(As)}setTracking(e,t=!1){this.tracking!==e&&(e?(this.freeView={zoom:this.zoom,panX:this.panX,panY:this.panY},this.zoom=this.trackingZoom,this.panX=null,this.panY=0):(this.trackingZoom=this.zoom,t?this.panX=this.focus:Object.assign(this,this.freeView)),this.tracking=e,ut("trackToken").setAttribute("aria-pressed",e),ut("freePan").setAttribute("aria-pressed",!e),this.dirty=!0)}fit(){this.setTracking(!1),this.zoom=0,this.panX=(xt(0)+xt(dt))/2,this.panY=0,this.dirty=!0}magnify(e,t){if(!e)this.setTracking(!0),this.zoom=1;else{let n=Math.max(this.minimum,this.zoom),r=ze(n*e,this.minimum,2.3);if(r===this.minimum)return this.fit();this.zoom=r,t!=null&&!this.tracking&&(this.panX=ze(this.focus+(t-this.w/2)*(1-n/r)/this.horizontal,xt(0),xt(dt)))}this.dirty=!0}clearBlocks(){for(let e of this.blocks.values())Bs(this.renderer,e);this.blocks.clear(),this.first=null}play(e){this.running=e,ut("playFlight").textContent=e?"Pause":this.phase>=dt?"Replay":"Play"}seek(e){this.phase=ze(e,0,dt),this.play(!1),this.dirty=!0}set(e,t){let n=this.lanes?.length===t.length&&t.every((s,a)=>s.frame===this.lanes[a].frame);n||(this.dirty=!0);let r=t.map(s=>s.slot).join(",");if(r!==this.key&&(this.key=r,this.clearBlocks()),!n){this.team=[];for(let s of t)this.team[s.slot]=s.pass}this.lanes=t,this.multi=t.length>1,e!==this.pass&&(this.pass=e,!this.advancing&&(!this.multi||!n)&&this.seek(0),this.dirty=!0)}tick(e){if(!this.pass||As.hidden||!this.running&&!this.dirty)return;if(this.running&&(this.phase+=e*Number(ut("rate").value)/2.5,this.phase>=dt)){this.advancing=!0;let y=this.advance();if(this.advancing=!1,y===null){this.phase=dt-1e-6;return}y?this.phase-=dt:(this.phase=dt,this.play(!1))}let t=As.clientWidth,n=As.clientHeight;if(!t||!n)return;this.dirty=!1;let r=this.renderer,s=this.camera,a=this.phase,o=vl(a);this.layer!==o&&(this.layer=o,this.onLayer(o-1)),(t!==this.w||n!==this.h)&&(this.w=t,this.h=n,r.size(t,n,Math.min(devicePixelRatio,1.75)));let c=Hf(s,t,n,xt(a),this.zoom,this.panX,this.panY);Object.assign(this,c);let{focus:l,half:u,scale:f}=c,h=ze(Math.ceil((l-u-17)/Ui)+1,0,Pe+1),d=ze(Math.floor((l+u+14)/Ui)+1,0,Pe+1);if(this.first!==h||this.last!==d){this.first=h,this.last=d;let y=[];for(let m=h;m<=d;m++)this.blocks.has(m)||this.blocks.set(m,Uf(m,this.lanes)),y.push(this.blocks.get(m));r.load(...y);for(let[m,p]of this.blocks)(m<h-1||m>d+1)&&(Bs(r,p),this.blocks.delete(m));this.graphs=y,Wn.dataset.range=h+"-"+d}let g=Math.min(1,f/10);for(let y of this.graphs){let m=y.frame!==this.pass||y.team!==this.team;!m&&y.gain===g||(y.team=this.team,y.gain=g,Ff(y,this.pass,this.team,g),m&&r.update(y,this.pass,ze(y.index,1,Pe)),y.frame=this.pass)}r.draw(s,{phase:a,time:a*2.5,scale:f,current:o,open:1,playing:!0,tracing:!0}),this.annotate(a,o)}label(e,t,n,r,s,a=!1){let o=jd.set(t,n,r).project(this.camera),c=(o.x+1)*this.w/2,l=(1-o.y)*this.h/2,u=5+e.length*3.4;if(c<u||c>this.w-u||l<12||l>this.h-48)return;let f=this.used++;this.labels[f]||(this.labels[f]=document.createElement("span"),ut("flightLabels").append(this.labels[f]));let h=this.labels[f];h.hidden=!1,h.textContent!==e&&(h.textContent=e),h.style.transform="translate("+c+"px,"+l+"px) translate(-50%,-50%)",h.style.color=s,h.classList.toggle("lit",a)}annotate(e,t){let n=this.pass;this.used=0,As.classList.toggle("multi",this.multi),Wn.setAttribute("aria-label",this.multi?this.lanes.map(({name:c,pass:l})=>c+" #"+l.id+" \xB7 L"+t+" "+l.layers[t-1].ids.map(u=>"E"+u).join(" ")).join(" \xB7 "):"Expanded decoder path from embedding through forty layers");for(let c of this.graphs){let l=c.index;if(this.scale<9){let u=5+18/this.scale,f=this.scale<.8?10:this.scale<2?5:this.scale<4?2:1;!l||l>Pe?this.label(l?"Output":"Input",xt(l?dt:0),u+24/this.scale,0,l?"#ffd184":"#65ffed"):(l===t||l%f===0||l===1&&f<5)&&this.label("L"+Ft(l),Ni(l),l===t?-u:u,0,"#73ffee",l===t);continue}if(l)if(l>Pe){if(this.label("LM head",xt(Pe+1.5),3.2,0,"#ffd184"),this.multi){for(let{slot:u,color:f,pass:h}of this.lanes)h.choices[0][0]>=0&&this.label(Ts(h.choices[0][1])+" \xB7 #"+h.choices[0][0],xt(dt),$n(u)-.54,0,f,e>=dt-.5);continue}this.label(n.choices[0][0]<0?"Prompt":Ts(n.choices[0][1])+" \xB7 #"+n.choices[0][0],xt(dt),-.9,0,"#ffd184",e>=dt-.5)}else{let u=Ni(l);if(this.label("L"+Ft(l),u-10.3,3.4,0,"#73ffee",l===t),this.scale<20)continue;this.label(l%4?"DeltaNet":"Attention",u-4.15,-3.45,0,"#8bc8ff"),this.label("Router",u+2.75,3.05,0,"#ccb0ff"),this.label("Merge",u+10.3,-3,0,"#ffce82"),l===2&&this.label("N-grams",u-12.13,3.65,0,"#85ffcd");for(let f of c.plates){if(f.expert==null||!f.src.endsWith("up_proj")||this.multi&&this.scale<32&&f.slot!=null)continue;let h=(this.team[f.slot]??n).layers[l-1],d=f.expert===8,g=d?"Shared "+Ln(h.shared):"E"+h.ids[f.expert];this.label(g,f.x,f.y,f.z,d?"#ffd183":f.slot!=null?f.color:"#efd9ff",e>=l+.54&&e<l+.84)}}else{if(this.multi){for(let{slot:u,color:f,pass:h}of this.lanes)this.label(Ts(h.text)+" \xB7 #"+h.id,xt(0),$n(u)-.54,0,f,e<.5);this.label("Embedding",xt(.5),3.1,0,"#65ffed");continue}this.label(Ts(n.text)+" \xB7 #"+n.id,xt(0),-.9,0,"#65ffed",e<.5),this.label("Embedding \xB7 row "+n.id,xt(.5),3.1,0,"#65ffed",e>=.5&&e<1)}}for(let c=this.used;c<this.labels.length;c++)this.labels[c].hidden=!0;let r=(e>=1&&e<Pe+1?"Layer "+Ft(t)+" / 40 \xB7 ":"")+Nf(e);ut("operation").textContent=r;let s=this.lanes.find(c=>c.frame===n.frame);ut("flightToken").style.color=s?.color??"",ut("flightToken").textContent=(s?s.name+" \xB7 ":"")+Ts(n.text)+" \xB7 #"+n.id,ut("progress").value=e,ut("progress").style.setProperty("--at",100*e/dt+"%");let a=e>=1&&e<Pe+1&&e-t>=.84,o=e<.5?-1:e<1?0:e>=Pe+1?Pe+1:a?t+1:t;for(let[c,l]of this.packets.entries()){let u=this.lanes[c];if(l.hidden=!u&&c>0||!(o===0||a||e>=Pe+1&&e<Pe+1.5),l.hidden)continue;let f=u?.pass??n;if(l.stage!==o||l.source!==f||l.color!==u?.color){l.stage=o,l.source=f,l.color=u?.color,l.style.outlineColor=u?.color??"",l.style.boxShadow=u?"0 0 15px "+u.color+"99":"";let w=l.getContext("2d");w.clearRect(0,0,128,256);let A=f.vector(o),T=Yd(A);for(let x=0;x<A.length;x++)w.fillStyle=u?.color??(A[x]<0?"#b399ff":"#61ffdf"),w.globalAlpha=.23+.77*Math.min(1,Math.abs(A[x])/T),w.fillRect(x%32*4,(63-Math.floor(x/32))*4,3,3)}let h=a?(e-t-.84)/.16:o===0?(e-.5)*2:(e-Pe-1)*2,d=o===0?h*h*(3-2*h):1,g=a?Ni(t)+10.3+4.4*h:xt(e),y=(u?$n(u.slot)*d:0)+(1-d)*5*(.5-(f.id+.5)/Ki),m=jd.set(g,y,0).project(this.camera),p=(1+m.x)*this.w/2,_=(1-m.y)*this.h/2,b=(u?.32:1)*this.scale*(.04+.96*d);l.style.transform="translate("+p+"px,"+_+"px) skewY(-13deg) scale("+b*.009+","+b*.017+") translate(-50%,-50%)",l.style.opacity=Math.min(1,8*h,8*(1-h))}if(o!==this.stage||n!==this.plotted){this.plotted=n,this.stage=o;let c=ut("vectorPlot"),l=c.getContext("2d");if(l.clearRect(0,0,2048,72),c.hidden=o<0,ut("vectorSource").textContent=o<0?"1 token ID":(o===0?"Embedding":o===Pe+1?"LM head input":"L"+Ft(o)+" attention input")+" \xB7 2,048 values",o<0)return;let u=n.vector(o),f=Yd(u);for(let h=0;h<u.length;h++)l.fillStyle=u[h]<0?"#b399ff":"#61ffdf",l.fillRect(h,36,1,-ze(u[h]/f*14,-36,36))}}};var Wc=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];var qc=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var Xc=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var jc=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var Yc=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];var Zc=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];var Jc=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var Go=[["path",{d:"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"}],["path",{d:"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"}]];var Vo=[["path",{d:"M5 21v-6"}],["path",{d:"M12 21V3"}],["path",{d:"M19 21V9"}]];var $c=[["path",{d:"M20 6 9 17l-5-5"}]];var Kc=[["path",{d:"m6 9 6 6 6-6"}]];var Qc=[["path",{d:"m15 18-6-6 6-6"}]];var eu=[["path",{d:"m9 18 6-6-6-6"}]];var tu=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]];var nu=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var iu=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];var ru=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];var su=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];var Wo=[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];var Es=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}],["path",{d:"M9 3v18"}],["path",{d:"M15 3v18"}]];var au=[["line",{x1:"4",x2:"20",y1:"9",y2:"9"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21"}]];var ou=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];var qo=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var lu=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];var cu=[["path",{d:"M15 3h6v6"}],["path",{d:"m21 3-7 7"}],["path",{d:"m3 21 7-7"}],["path",{d:"M9 21H3v-6"}]];var uu=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var fu=[["path",{d:"M12 12v-2"}],["path",{d:"M12 18v-2"}],["path",{d:"M16 12v-2"}],["path",{d:"M16 18v-2"}],["path",{d:"M2 11h1.5"}],["path",{d:"M20 18v-2"}],["path",{d:"M20.5 11H22"}],["path",{d:"M4 18v-2"}],["path",{d:"M8 12v-2"}],["path",{d:"M8 18v-2"}],["rect",{x:"2",y:"6",width:"20",height:"10",rx:"2"}]];var hu=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var du=[["path",{d:"M5 12h14"}]];var pu=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];var mu=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];var gu=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];var xu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}],["path",{d:"m8 9 3 3-3 3"}]];var _u=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}],["path",{d:"m10 15-3-3 3-3"}]];var yu=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var vu=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var Su=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Mu=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];var wu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var bu=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"m16 16-1.9-1.9"}]];var Au=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var Tu=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Eu=[["path",{d:"M13.971 4.285A2 2 0 0 1 17 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M21 20V4"}]];var Cu=[["path",{d:"M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}],["path",{d:"M3 4v16"}]];var Ru=[["path",{d:"M17 5H3"}],["path",{d:"M21 12H8"}],["path",{d:"M21 19H8"}],["path",{d:"M3 12v7"}]];var Pu=[["path",{d:"M12 4v16"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}],["path",{d:"M9 20h6"}]];var Lu=[["path",{d:"m10.586 5.414-5.172 5.172"}],["path",{d:"m18.586 13.414-5.172 5.172"}],["path",{d:"M6 12h12"}],["circle",{cx:"12",cy:"20",r:"2"}],["circle",{cx:"12",cy:"4",r:"2"}],["circle",{cx:"20",cy:"12",r:"2"}],["circle",{cx:"4",cy:"12",r:"2"}]];var Iu=[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2"}]];var Du=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var b1={Box:Jc,Layers:qo,Crosshair:tu,ChartNoAxesColumn:Vo,BookOpen:Zc,Info:ou,Maximize:uu,Minimize:hu,Plus:Su,Minus:du,Scan:Au,ScanSearch:bu,Mouse:mu,MousePointer2:pu,RotateCcw:wu,ChevronRight:eu,ChevronLeft:Qc,ChevronDown:Kc,ArrowRight:Xc,ArrowUpRight:jc,ArrowLeft:qc,StepBack:Eu,StepForward:Cu,Play:vu,Pause:yu,X:Du,Gauge:su,Settings:Tu,Check:$c,Orbit:gu,Activity:Wc,AudioLines:Yc,Braces:Go,PanelRightClose:xu,PanelRightOpen:_u,Grid3x3:Es,Grid2x2:Wo,Hash:au,Download:nu,FileText:ru,ExternalLink:iu,Waypoints:Lu,Lightbulb:lu,Maximize2:cu,Type:Pu,TextQuote:Ru,Workflow:Iu,MemoryStick:fu,RefreshCw:Mu};function Xo(i,e=18,t=1.7){let n=b1[i].map(([r,s])=>"<"+r+" "+Object.entries(s).map(([a,o])=>a+'="'+o+'"').join(" ")+"/>").join("");return`<svg aria-hidden="true" class="icon ${i}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`}function Zd(i=document){i.querySelectorAll("[data-icon]").forEach(e=>{let[t,n]=e.dataset.icon.split(" ");e.outerHTML=Xo(t,n)})}function Nu(i){let e=document.createElement("button");return e.className="annotation "+(i.side>0?"above":"below")+(i.token?" word":""),e.style.setProperty("--tint",i.color),e.dataset.part=i.id||i.target.id,e.innerHTML=`<span class="callout">${i.token?"":"<i></i>"}${i.title}${i.subtitle?" <b>"+i.subtitle+"</b>":""}</span>${i.token?"<strong></strong>":""}<span class="leader"></span>`,e}var jo=class{constructor(e,t){this.el=e,this.view=t,this.banks=[]}mount(e){if(e?.mode==="model"){this.model=e;for(let t of e.labels)this.el.append(t.element=Nu(t)),t.id==="stack"&&(this.stack=t);for(let t of[-1,1]){let n=Nu({id:"bank",side:1,title:"",color:t<0?"#73c9fa":"#bb9bff"});n.classList.add("bank-label"),n.hidden=!0,this.banks.push({element:n,side:t}),this.el.append(n)}return}if(this.detail)for(let t of this.detail.labels)t.element.remove();if(this.detail=e,e)for(let t of e.labels)t.element||(t.element=Nu(t)),this.el.append(t.element)}token(e){for(let t of this.model.labels){if(!t.token)continue;let n=t.token==="input"?e.text:e.choices[0][1];t.element.querySelector("strong").textContent=pn(n),t.element.setAttribute("aria-label",t.title+" "+pn(n))}}mark(e){let t=this.stack.element;t.dataset.active!==String(e)&&(t.dataset.active=e,this.active=e?this.model.byId.get("layer-"+e):null,t.style.setProperty("--tint",this.active?.color??"#a999ff"),t.querySelector(".callout").innerHTML=e?`<i></i> Layer ${Ft(e)} <b>/ 40</b>`:"<i></i>Decoder <b>\xD7 40</b>",this.view.cameraDirty=!0)}avoid(e){for(let{el:t,left:n,right:r,top:s,bottom:a}of this.boxes||[]){let o=e&&n<e.right+8&&r>e.left-8&&a>e.top-3&&s<e.bottom+3;t.classList.toggle("obscured",!!o&&!t.matches(":hover,:focus-visible"))}}position(){let e=this.view;if(!e.showLabels||!e.plan)return;let{w:t,h:n,focus:r,plan:s,open:a,solo:o}=e,c=t<650,l=t<490,u=this.boxes=[],f=[[this.model,1-In(a,.018,.25)],[this.detail,In(a,.53,.94)]],h=(g,y,m,p,_,b,w,A=!1)=>{let{x:T,y:x}=y,M=ze(T,p/2+2,t-p/2-2),N=M-p/2,R=M+p/2,P=L=>u.some(H=>N<H.right+4&&R>H.left-4&&L-_/2<H.bottom+5&&L+_/2>H.top-5),D=ze(x-m*b,_/2+5,n-_/2-5);A&&P(D)&&(m=-1,D=ze(y.bottom+b,_/2+5,n-_/2-5));let z=A&&m<0?y.bottom:x;A&&(g.classList.toggle("below",m<0),g.classList.toggle("above",m>0)),g.hidden=P(D)||Math.abs(T-M)>50||(z-D)*m<_/2,!g.hidden&&(u.push({el:g,left:N,top:D-_/2,right:R,bottom:D+_/2}),g.classList.remove("obscured"),g.style.opacity=String(w),g.style.transform=`translate3d(${M.toFixed(1)}px,${D.toFixed(1)}px,0) translate(-50%,-50%)`,g.style.setProperty("--stem",Math.max(0,Math.abs(z-D)-_/2-2)+"px"))};for(let[g,y]of f){if(!g)continue;let m=g===this.detail,p=[...g.labels].sort((_,b)=>+!!b.token-+!!_.token);for(let _ of p){let{target:b,element:w,side:A}=_,T=m&&c&&["mix","moeMix","attnOut","shared","collect"].includes(b.id);if(y<.015||T){w.hidden=!0;continue}let x=!c&&_===this.stack&&this.active,M=(x||b).pose,N=M.x;_.x!=null&&!x&&(N=m?et(this.model.byId.get("layer-"+r).x,s.x(_.x),a):_.x);let R=e.screen(N,M.y+A*M.h/2,M.z),P=_.token&&c?47:(_.length||32)*(l?.76:c?.84:1),D=_.token?l?72:112:_.title.length*7+(_.subtitle?52:23),z=(_.token?58:24)*(l?.82:1);h(w,R,A,D,z,P,y)}}let d=In(a,.6,1)*(1-In(o,0,.57));for(let{element:g,side:y}of this.banks){let m=y<0?1:r+1,p=y<0?r-1:Pe,_=r+y;if(m>p||d<.02){g.hidden=!0;continue}let b=this.model.byId.get("layer-"+m).pose,w=this.model.byId.get("layer-"+p).pose,A=m===p?Ft(m):Ft(m)+"\u2013"+Ft(p);g.dataset.part!=="layer-"+_&&(g.dataset.part="layer-"+_,g.querySelector(".callout").innerHTML=Xo("Layers",13)+A,g.setAttribute("aria-label",`${m===p?"Layer":"Layers"} ${A}. Open layer ${_}`));let T=(b.x+w.x)/2,x=Math.max(b.h,w.h)*.5,M=e.screen(T,x,0);M.bottom=e.screen(T,-x,0).y,h(g,M,1,l?47:66,21,l?23:32,d,!0)}}},Uu=i=>{let e=pn(i);return e.length>21?e.slice(0,20)+"\u2026":e};function A1(i,e,t,n){let r="\u201C"+Uu(e.text)+"\u201D";if(i.startsWith("layer-")){let u=+i.slice(6),f=e.layers[u-1],h=Qt("common")+Qt(jt(u)?"sparse":"delta")+(u===2?Qt("ple"):0),d;if(u===1)d=`Starts a running memory of the text. It updates that memory with ${r} and passes the result to the next layer.`;else if(u===2)d="Looks up pairs and triples of recent tokens, then adds those short phrase patterns to the running memory.";else if(!f.memory)d=jt(u)?"This layer reads earlier tokens with attention. The sheet shows its measured input vector.":"This layer updates the running memory. The sheet shows its measured input vector.";else if(jt(u)){let g=e.index+1,y=f.memory.subarray(0,g),m=y.indexOf(Math.max(...y)),p=n?.steps[m]?.text;d=g===1?"Looks back at individual tokens. At the start of the text it can only read the first token.":`Reads ${g} tokens, including ${r}. The first attention head focuses most on ${p==null?"position "+(m+1):"\u201C"+Uu(p)+"\u201D"} (${Ln(y[m])}).`,u===40&&(d="Makes the final check of earlier tokens. After its experts update the result, the output head scores possible next tokens.")}else{let g=f.memory.subarray(0,32).reduce((y,m)=>y+m,0)/32;d=e.index===0?`Starts a running memory for ${r}. Each of the 32 heads writes its own summary for later tokens.`:`Updates a running memory for ${r}. On average, its 32 heads keep ${Ln(g)} of their previous state before writing.`}return{eyebrow:"Layer "+Ft(u)+" / 40",meta:yf(h)+" weights",title:u===2?"Gated DeltaNet + n-grams":_f(u),body:d,stat:`8 experts chosen \xB7 #${f.ids[0]} leads at ${Ln(f.scores[0])}`,weights:h}}let s=e.layers[t-1];if(i.startsWith("expert-")||i==="shared"){let u=i==="shared",f=Number(i.slice(7));return{eyebrow:"Layer "+Ft(t),meta:"3.15M weights",title:u?"Shared expert":xl(i,e,t),body:u?"This network runs for every token. Its own gate decides how much of the result to add.":`One of eight small networks chosen for ${r}. It expands features through two projections, then sends a weighted update back.`,stat:u?"Shared gate \xB7 "+Ln(s.shared):`Rank ${f+1} of 8 \xB7 ${Ln(s.scores[f])} of the routed mix`}}let a=jt(t),o={token:[`The text is split into small pieces. This piece, ${r}, has its own number in the vocabulary.`,"Token ID "+hl(e.id)],next:e.choices[0][2]==null?e.choices[0][0]<0?["The model is reading the prompt. Prediction begins at the last prompt token.","Prompt input"]:["Greedy prediction for the current input.","Token ID "+hl(e.choices[0][0])]:[`The model gives ${r} a possible continuation. The highest score belongs to \u201C${Uu(e.choices[0][1])}\u201D.`,"Probability \xB7 "+Ln(e.choices[0][2])],embed:["Finds the row for this token and turns it into a list of numbers. These are the starting values for the four streams.","1 token ID \u2192 2,048 numbers"],output:["Compares the final vector with every vocabulary row to score possible next tokens.","2,048 numbers \u2192 248,320 scores"],stack:["Each layer reads the context, asks a few small networks for updates and passes the result onward. Zoom in on a sheet to open it.","30 memory layers \xB7 10 attention layers"],mix:["Four copies of the token\u2019s running state travel through the model. A gate blends them into one input for attention.","4 streams \u2192 2,048 numbers"],ple:["Checks the last two and three token IDs together so common patterns can contribute to this layer.","16 rows \xD7 128 numbers"],"projection-0":a?["Builds questions about what earlier tokens matter and gates that control how much of each answer passes through.","16 queries and 16 output gates"]:["Prepares what to look for, how to find it and the information to write into memory.","16 queries \xB7 16 keys \xB7 32 values"],"projection-1":a?["Gives this position a searchable key so future tokens can find it.","2 keys \xD7 256 numbers"]:["Controls how much of the existing memory each head keeps before writing new information.","32 retention gates"],"projection-2":a?["Stores information from this token for later positions to read.","2 values \xD7 256 numbers"]:["Controls how strongly each head corrects its memory when the new value differs from its prediction.","32 update gates"],"projection-3":["Lets the model choose which parts of the memory readout to pass on.","4,096 output gates"],memory:a?["Compares questions with cached keys, then blends the matching values. Each head can focus on different tokens.",`16 heads \xB7 ${e.index+1} visible positions`]:["Reads and updates a compact memory. The memory stays the same size even as more words arrive.","32 memory matrices \xB7 128 \xD7 128 each"],attnOut:["Combines the heads and brings their answer back to the width used by the residual streams.","4,096 \u2192 2,048 numbers"],moeMix:["Blends the four streams again after attention. The result goes to the router and the active experts.","4 streams \u2192 2,048 numbers"],router:[`Scores 256 small networks for ${r}. The top eight share the work, while one shared expert always runs.`,`Expert #${s.ids[0]} leads at ${Ln(s.scores[0])}`],collect:["Adds together the eight weighted answers and the shared expert\u2019s answer. Each stream gets its own scaled copy.",t===Pe?"Next \xB7 Final readout":"Next \xB7 Layer "+Ft(t+1)]},[c,l]=o[i]||["Choose this operation to inspect it.",""];return{title:xl(i,e,t),body:c,stat:l,eyebrow:["next","token","output","embed","stack"].includes(i)?"Model view":"Layer "+Ft(t),meta:""}}var Yo=class{constructor(e,t){this.el=e,this.view=t,this.screenPoint=new B}hide(){this.id=null,this.el.hidden=!0,this.el.removeAttribute("data-part"),this.view.labels.avoid(null)}show(e){let t=performance.now(),n=!this.id||t-this.shownAt>180;this.id=e,this.shownAt=t,this.refresh(n)}refresh(e=!1){if(!this.id)return;let t=this.view,n=this.id==="stack"&&t.current?"layer-"+t.current:this.id,a=(t.detail&&n==="layer-"+t.focus?t.detail.byId.get("mix"):t.model.byId.get(n))||(n==="stack"?t.model.byId.get("layer-20"):t.detail?.byId.get(n));if(!a)return this.hide();this.target=a;let o=A1(n,t.pass,t.focus,t.example),c=this.el;c.dataset.part=n,c.style.setProperty("--tone",a.color),c.classList.toggle("instant",t.reduce),(e||!this.panel)&&(c.innerHTML=`<svg class="tether" aria-hidden="true">
          <path pathLength="1"></path><circle r="7" class="pin-halo"></circle><circle r="3" class="pin"></circle>
        </svg>
        <div class="tip-card">
          <div class="tip-meta"><span></span><span></span></div>
          <strong></strong><p></p>
          <div class="tip-fact"></div>
        </div>`,this.panel=c.querySelector(".tip-card"),this.path=c.querySelector("path"),this.pins=c.querySelectorAll("circle"));let l=f=>this.panel.querySelector(f);l(".tip-meta span:first-child").textContent=o.eyebrow,l(".tip-meta span:last-child").textContent=o.meta,l("strong").textContent=o.title,l("p").textContent=o.body;let u=l(".tip-fact");u.innerHTML=Xo(o.weights?"Grid2x2":"Activity",14),u.append(o.stat),c.hidden=!1,this.position()}position(){if(!this.id||!this.panel)return;let{w:e,h:t,scale:n,camera:r,labels:s}=this.view,a=this.target.pose,o=this.view.screen(a.x,a.y,a.z),c=this.panel,l=c.offsetWidth,u=c.offsetHeight,f=o.x>=e/2?-1:1,h=(f>0?e-o.x:o.x)-l,d=h>=40,g=!d&&o.y<t/2,y=d||g?1:-1,m=new B(a.x,a.y+y*a.h*.43,a.z),p=this.view.screen(a.x,a.y,a.z+1).x-o.x;if(Math.abs(p)>.001){let q=(ze(o.x,14,e-14)-o.x)/p;m.z+=ze(q,-a.d*.49,a.d*.49)}let _=this.view.screen(m.x,m.y,m.z).y,b=this.view.screen(a.x,a.y+1,a.z).y-o.y,w=(ze(_,16,t-16)-_)/b;m.y=ze(m.y+w,a.y-a.h*.49,a.y+a.h*.49);let A=this.view.screen(m.x,m.y,m.z),T=d?Math.min(74,Math.max(26,h*.53)):0,x=m.clone().addScaledVector(this.screenPoint.setFromMatrixColumn(r.matrixWorld,0),d?f*(T+l/2)/n:0),M=d?44:(g?-1:1)*(u/2+40);x.addScaledVector(this.screenPoint.setFromMatrixColumn(r.matrixWorld,1),M/n);let N=this.view.screen(x.x,x.y,x.z),R=ze(N.x-l/2,7,e-l-7),P=ze(N.y-u/2,7,t-u-7),D=d?f>0?R:R+l:ze(A.x,R+16,R+l-16),z=d?P+u*.54:g?P:P+u,L=d?et(A.x,D,.48):D,H=d?z:et(A.y,z,.5);this.path.setAttribute("d",`M ${A.x} ${A.y} L ${L} ${H} L ${D} ${z}`);for(let q of this.pins)q.setAttribute("cx",A.x),q.setAttribute("cy",A.y);c.style.left=R+"px",c.style.top=P+"px",c.style.transformOrigin=`${D-R}px ${z-P}px`,c.style.setProperty("--fly",A.x-D+"px"),c.style.setProperty("--rise",A.y-z+"px"),c.style.setProperty("--tilt",f*19+"deg"),s.avoid({left:R,right:R+l,top:P,bottom:P+u})}};var Zi={yaw:.5,pitch:.265,magnification:1,x:0,y:0},Zo={...Zi,pitch:.19,yaw:.52},Cs=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y),Jd=Object.keys(Zi),Jo=i=>i?.startsWith("layer-")?+i.slice(6):0,T1=i=>i===2?"ple":i%4===0?"sparse":"delta",$o=new B,Ko=class{constructor(e,t){this.el=e,this.canvas=e.querySelector("canvas"),this.onSelect=t,this.camera=new Bn(-1,1,1,-1,.1,240),this.view={...Zi},this.aim={...Zi},this.points=new Map,this.variants=new Map,this.model=Di(zr("model")),this.time=this.phase=this.current=this.lastDraw=0,this.open=this.solo=0,this.isolated=!1,this.focus=1,this.showLabels=!0,this.reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,this.labels=new jo(e.querySelector(".labels"),this),this.tip=new Yo(e.querySelector(".hover"),this);let n=this.canvas.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"low-power"});this.renderer=n?new Cr(this.canvas,n):new Rr(this.canvas),this.lowPower=!n,this.canvas.dataset.backend=n?"webgl2":"canvas2d",this.renderer.load(this.model),this.labels.mount(this.model),this.invalidateLayout(),this.listen(),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e),this.resize()}invalidateLayout(){this.layoutDirty=this.cameraDirty=this.dirty=!0}resize(e=!1){let t=this.el.clientWidth,n=this.el.clientHeight;if(!t||!n)return;let r=Math.min(2,Math.max(1,devicePixelRatio),Math.sqrt(28e5/(t*n)));!e&&this.w===t&&this.h===n&&this.dpr===r||(this.w=t,this.h=n,this.dpr=r,this.renderer.size(t,n,r),this.cameraDirty=this.dirty=!0,this.mode&&this.updateCamera())}reset(e=!1){let t=this.mode==="layer"?Zo:Zi;this.motion&&(this.motion.to={...t}),Object.assign(this.aim,t),(e||this.reduce)&&Object.assign(this.view,t),this.cameraDirty=this.dirty=!0,this.clearHover()}setLabels(e){this.showLabels=e,this.labels.el.hidden=!e,this.cameraDirty=this.dirty=!0}isolate(e){this.isolated=e,this.clearHover(),this.isolation={from:this.solo,to:e?1:0,time:0},this.invalidateLayout()}travel(e,t,n=.91){let r={...t},s=Math.PI*2;r.yaw+=s*Math.round((this.view.yaw-r.yaw)/s),this.motion={from:{...this.view},to:r,start:this.open,end:e,time:0,duration:n*Math.max(.2,Math.abs(e-this.open))},this.clearHover(),this.invalidateLayout(),this.el.dataset.state=e?"opening":"closing"}activate(e){let t=T1(e);this.variants.has(t)||this.variants.set(t,Di(zr("layer",e)));let n=this.variants.get(t);this.detail!==n&&(this.detail=n,this.renderer.load(this.model,n),this.labels.mount(n)),this.focus!==e&&this.clearHover(),this.focus=e,this.renderer.update(n,this.pass,e),this.invalidateLayout()}set(e,t,n,r=!1,s=!1,a){this.example=a;let o=this.mode,c=t!==this.pass,l=n!==this.layer;this.mode=e,this.pass=t,this.layer=n;let u=[];for(let f of this.model.plates){if(!f.layer)continue;let h=r&&f.layer===n;f.expertInput!==h&&u.push(f.layer),f.expertInput=h}(c||u.length)&&this.renderer.update(this.model,t,n,c?null:u),c&&(this.labels.token(t),this.tip.refresh(),this.cameraDirty=this.dirty=!0),o||(this.el.dataset.state="model"),o!==e?(this.transfer=null,e==="layer"?(this.motion||(this.overview={...this.view}),this.activate(n),this.travel(1,Zo)):o&&this.travel(0,this.overview||Zi,.79)):e==="layer"&&(c||l)&&(this.follow&&this.open>.33&&!s&&!this.reduce?(this.transfer={layer:n},this.travel(0,Zi,.41)):(this.transfer&&(this.transfer=null,this.travel(1,Zo,.56)),this.activate(n))),this.follow=!1}mark(e){this.labels.mark(e),this.hover==="stack"&&this.tip.refresh()}move(e){if(this.isolation){let t=this.isolation;t.time+=e;let n=this.reduce?1:Math.min(1,t.time/.47);this.solo=et(t.from,t.to,Br(n)),n===1&&(this.isolation=null),this.invalidateLayout()}if(this.motion){let t=this.motion;t.time+=e;let n=this.reduce?1:Math.min(1,t.time/t.duration);this.open=et(t.start,t.end,Br(n));for(let r of Jd)this.view[r]=et(t.from[r],t.to[r],Br(n));if(this.invalidateLayout(),n===1)if(this.open=t.end,Object.assign(this.aim,t.to),this.motion=null,this.el.dataset.state=this.open?"layer":"model",this.transfer){let{layer:r}=this.transfer;this.transfer=null,this.activate(r),this.travel(1,Zo,.58)}else this.open||(this.detail=null,this.renderer.load(this.model),this.labels.mount(null));return}for(let t of Jd){let n=Math.abs(this.view[t]-this.aim[t]);n>0&&(this.view[t]=this.reduce||n<2e-4?this.aim[t]:et(this.view[t],this.aim[t],1-Math.exp(-e*14)),this.cameraDirty=this.dirty=!0)}}updateCamera(){let{w:e,h:t,view:n,camera:r,open:s}=this;this.scale=Tf(e,t,s,this.solo)*n.magnification;let a=e/this.scale,o=t/this.scale,l=this.model.byId.get("layer-"+this.focus).x*Math.sin(s*Math.PI)*.18;r.left=-a/2-n.x/this.scale,r.right=a/2-n.x/this.scale,r.top=o/2+n.y/this.scale,r.bottom=-o/2+n.y/this.scale,r.position.set(l+70*Math.sin(n.yaw)*Math.cos(n.pitch),70*Math.sin(n.pitch),70*Math.cos(n.yaw)*Math.cos(n.pitch)),r.lookAt(l,0,0),r.updateProjectionMatrix(),r.updateMatrixWorld(),this.labels.position(),this.tip.position()}screen(e,t,n){return $o.set(e,t,n).project(this.camera),{x:($o.x+1)*this.w/2,y:(1-$o.y)*this.h/2,depth:$o.z}}tick(e,t,n,r){!this.mode||!this.w||!this.h||(this.move(e),this.layoutDirty&&(this.plan=bf(this.model,this.detail,this.focus,this.open,this.solo),this.el.dataset.unfold=this.open.toFixed(4),this.el.dataset.layer=this.focus,this.el.dataset.context=this.model.visible?"all":"single",this.layoutDirty=!1,this.cameraDirty=this.dirty=!0),this.reduce||(this.time+=e*(n?r:.34)),!(!this.dirty&&(this.reduce||t-this.lastDraw<(this.lowPower?66:n?15:32)))&&(this.cameraDirty&&this.updateCamera(),this.renderer.draw(this.camera,{time:this.time,phase:this.phase,current:this.current,open:this.open,scale:this.scale*et(1,Yt,this.open),playing:n,hover:this.hover}),this.lastDraw=t,this.cameraDirty=this.dirty=!1))}local(e){let t=this.canvas.getBoundingClientRect();return{x:e.x-t.left,y:e.y-t.top}}pick(e,t,n=!1){if(!this.mode||!this.w||!this.h)return null;let r=this.model;if(r.visible)for(let o of r.nodes){if(o.layer||o.cover||o.pose.opacity<.1)continue;let{x:c,y:l,z:u}=o.pose;if(Cs(this.screen(c,l,u),{x:e,y:t})<(this.open>.5?9:17))return o.id}let s=this.renderer.select(2*e/this.w-1,1-2*t/this.h,this.camera);return s&&!s.layer?s.id:(r.visible?Af(r.plates,(...o)=>this.screen(...o),e,t,n?8:3):null)||s?.id||null}inspect(e){e&&(this.follow=!!Jo(e)&&this.mode==="layer",this.clearHover(),this.onSelect(e),this.follow=!1)}showHover(e,t=!1){if(!e||this.motion)return this.clearHover();this.hover===e&&!t||(this.hover=e,this.sticky=t,this.dirty=!0,this.canvas.style.cursor="pointer",this.tip.show(e))}clearHover(){!this.hover&&!this.sticky&&this.canvas.style.cursor===""||(this.hover=null,this.sticky=!1,this.canvas.style.cursor="",this.tip.hide(),this.dirty=!0)}zoom(e,t=0,n=0,r=null){let s=e>1;if(!Number.isFinite(e)||e<=0||e===1)return;let a=r?r.id:this.hover,c=Jo(a)||(a==="stack"?this.current||this.layer:0)||(!r&&!a&&this.mode==="model"?this.current:0);if(r?.latched)return;r&&(r.amount+=Math.log(e));let l=r?r.amount:Math.log(e);if(this.motion){(this.motion.end===1&&!s&&l<-.1||this.motion.end===0&&s&&l>.08&&this.mode==="model")&&(r&&(r.latched=!0),this.inspect(s?"layer-"+this.focus:"overview"));return}if(s&&c&&(this.mode==="model"||c!==this.focus)){l>=.08&&(r&&(r.latched=!0),this.inspect("layer-"+c));return}if(this.mode==="layer"&&!s&&this.aim.magnification*e<.89){r&&(r.latched=!0),this.inspect("overview");return}let u=this.aim.magnification,f=ze(u*e,.47,4.8),h=f/u;this.aim.x=(this.aim.x-t)*h+t,this.aim.y=(this.aim.y-n)*h+n,this.aim.magnification=f,this.dirty=!0}listen(){let{canvas:e,el:t}=this;t.addEventListener("wheel",a=>{a.preventDefault();let{x:o,y:c}=this.local({x:a.clientX,y:a.clientY}),l=a.deltaY*(a.deltaMode===1?18:a.deltaMode===2?this.h:1);if(l===0)return;let u=Math.sign(l),f=performance.now();if(!this.wheel||u!==this.wheel.direction||f-this.wheel.at>195||Math.hypot(o-this.wheel.x,c-this.wheel.y)>27){let h=a.target.closest("[data-part]")?.dataset.part||this.pick(o,c);this.wheel={direction:u,x:o,y:c,id:h,amount:0}}this.wheel.at=f,this.zoom(Math.exp(-ze(l*(a.ctrlKey?.011:.00225),-.44,.44)),o-this.w/2,c-this.h/2,this.wheel),(!this.wheel.id||!Jo(this.wheel.id)||l>0)&&this.clearHover()},{passive:!1}),e.addEventListener("contextmenu",a=>a.preventDefault()),e.addEventListener("pointerdown",a=>{if(clearTimeout(this.pressTimer),this.clearHover(),this.keyboardExploring=!1,this.wheel=null,e.setPointerCapture(a.pointerId),this.points.set(a.pointerId,{x:a.clientX,y:a.clientY}),this.start={x:a.clientX,y:a.clientY,pan:a.button>0||a.shiftKey,moved:this.points.size>1},e.style.cursor="grabbing",this.points.size===2){let[o,c]=[...this.points.values()],l=this.local({x:(o.x+c.x)/2,y:(o.y+c.y)/2});this.pinch={id:this.pick(l.x,l.y,!0),amount:0}}else if(a.pointerType==="touch"){let o=this.local(this.start);this.pressTimer=setTimeout(()=>{this.start.moved||this.points.size!==1||(this.start.moved=!0,this.showHover(this.pick(o.x,o.y,!0),!0))},420)}}),e.addEventListener("pointermove",a=>{if(this.points.has(a.pointerId)){let o=this.points.get(a.pointerId),c={x:a.clientX,y:a.clientY},l=c.x-o.x,u=c.y-o.y;if(Cs(c,this.start)>4&&(this.start.moved=!0),this.sticky&&Cs(c,this.start)>8&&this.clearHover(),this.points.size>1){let f=[...this.points.values()].find(d=>d!==o),h=this.local({x:(c.x+f.x)/2,y:(c.y+f.y)/2});this.zoom(Cs(c,f)/Math.max(1,Cs(o,f)),h.x-this.w/2,h.y-this.h/2,this.pinch),!this.motion&&!this.pinch?.latched&&(this.aim.x+=l/2,this.aim.y+=u/2)}else!this.motion&&!this.pinch&&!this.sticky&&this.start.moved&&(this.start.pan?(this.aim.x+=l,this.aim.y+=u):(this.aim.yaw-=l*.007,this.aim.pitch=ze(this.aim.pitch+u*.006,-1.44,1.44)));this.points.set(a.pointerId,c),this.dirty=!0}else if(a.pointerType!=="touch"&&!this.motion){let o=this.local({x:a.clientX,y:a.clientY});this.showHover(this.pick(o.x,o.y))}}),e.addEventListener("pointerleave",()=>{this.sticky||this.clearHover()});let n=a=>{clearTimeout(this.pressTimer);let o=this.local({x:a.clientX,y:a.clientY}),c=a.type==="pointerup"&&this.points.has(a.pointerId)&&!this.start.moved&&!this.start.pan&&!this.motion?this.pick(o.x,o.y,a.pointerType==="touch"):null;this.points.delete(a.pointerId),this.points.size||(this.pinch=null),this.sticky||this.clearHover(),c&&this.inspect(c)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),document.addEventListener("pointerdown",a=>{a.target!==e&&this.sticky&&this.clearHover()},!0);let r=this.labels.el;r.addEventListener("click",a=>this.inspect(a.target.closest("[data-part]")?.dataset.part));let s=a=>{let o=a.target.closest("[data-part]")?.dataset.part;o&&!this.motion&&this.showHover(o)};r.addEventListener("pointerover",s),r.addEventListener("pointerout",a=>{r.contains(a.relatedTarget)||this.clearHover()}),r.addEventListener("focusin",s),r.addEventListener("focusout",()=>this.clearHover()),e.addEventListener("focus",()=>{this.keyboardExploring=!this.points.size&&e.matches(":focus-visible"),this.keyboardExploring&&this.mode==="model"&&this.showHover("layer-"+this.layer,!0)}),e.addEventListener("keydown",a=>{if(this.motion||a.altKey||a.ctrlKey||a.metaKey||a.shiftKey)return;let o=Jo(this.hover)||this.layer;if(a.key==="Escape"&&this.sticky)this.clearHover();else if(a.key==="Enter")this.keyboardExploring=!0,this.inspect(this.hover||"layer-"+o);else if(this.keyboardExploring&&(a.key==="ArrowLeft"||a.key==="ArrowRight")){let c=ze(o+(a.key==="ArrowLeft"?-1:1),1,Pe);c!==this.layer&&this.mode==="layer"&&this.isolated?this.inspect("layer-"+c):this.showHover("layer-"+c,!0)}else return;a.preventDefault(),a.stopPropagation()}),e.addEventListener("blur",()=>{this.keyboardExploring=!1,this.sticky&&this.clearHover()}),e.addEventListener("webglcontextrestored",()=>{this.renderer.clear(),this.renderer.load(this.model,this.detail),this.renderer.update(this.model,this.pass,this.layer),this.detail&&this.renderer.update(this.detail,this.pass,this.focus),this.invalidateLayout(),this.resize(!0)})}};var Ht=i=>document.getElementById(i),$d=document.querySelectorAll("[data-view]");function Kd(i){let e=i.vectors,t=new Uint32Array(e.length);for(let s=0;s<e.length;s++)t[s]=e[s]<<16;let n=new Float32Array(t.buffer),r=s=>n.subarray(2048*s,2048*(s+1));return{frame:i,vector:r,index:i.pos,text:i.text,id:i.token,choices:[[i.predicted,i.prediction??"\u2026",null]],layers:i.layers.map(({pairs:s,gate:a},o)=>{let c=[...s].sort((u,f)=>f.w-u.w),l=new Float32Array(256);for(let{id:u,w:f}of c)l[u]=f;return{ids:c.map(u=>u.id),scores:c.map(u=>u.w),shared:a,router:l,attention:r(o+1)}}),surface(s,a,o){if(s.src==="embed")return r(0);if(s.src==="output")return r(41);if(s.src==="router")return a.router;if(s.src==="outputMix")return r(o+1);if(s.expert!=null){let c=s.score??(s.expert===8?a.shared:a.scores[s.expert]),l=new Float32Array(s.rows*s.cols);return l.fill(1,0,Math.round(c*l.length))}return a.attention}}}function Qd(i,e,t){let n,r=[];Zd();let s="model",a,o=!1,c=new Ko(Ht("viewport"),g=>{g.startsWith("layer-")?u("layer",Number(g.slice(6))-1):g==="overview"?u("model"):g==="stack"?u("layer"):c.showHover(g,!0)}),l=Ef(c);function u(g,y){s=g;for(let m of $d)m.dataset.view===s?m.setAttribute("aria-current","page"):m.removeAttribute("aria-current");s==="flight"?(n??=new Ho(e,t),n.dirty=!0,n.layer=null):n?.play(!1),Ht("tokenPairs").hidden=Ht("flight").hidden=s!=="flight",Ht("viewport").hidden=s==="grid"||s==="flight",Ht("map").hidden=s!=="grid",Ht("flightCamera").hidden=Ht("fitFlight").hidden=s!=="flight",Ht("home").title=s==="flight"?"Reset camera and follow token":"Reset camera",Ht("camera").hidden=s==="grid",Ht("hint").textContent=s==="flight"?"Drag to pan  \xB7  Scroll to zoom":s==="grid"?"Rows 1\u201340  \xB7  Expert IDs 0\u2013255 left to right  \xB7  Click a row":s==="layer"?"Hover to inspect  \xB7  Expert fill shows routing weight  \xB7  Esc to fold":"Drag to orbit   \xB7   Zoom on a layer to open it   \xB7   Click to inspect",c.clearHover(),c.resize(),i(s,y)}for(let g of $d)g.onclick=()=>u(g.dataset.view===s&&s==="grid"?"model":g.dataset.view);Ht("fitFlight").onclick=()=>n.fit(),Ht("out").onclick=()=>s==="flight"?n.magnify(.812):c.zoom(.812),Ht("in").onclick=()=>s==="flight"?n.magnify(1.23):c.zoom(1.23),Ht("home").onclick=()=>s==="flight"?n.magnify(0):c.reset(),Ht("expand").onclick=()=>document.fullscreenElement?document.exitFullscreen():Ht("app").requestFullscreen(),document.addEventListener("keydown",g=>{g.key==="Escape"&&s!=="model"&&u("model")});let f=performance.now();function h(g){let y=Math.min(s==="flight"?1:.12,(g-f)/1e3);f=g,s==="flight"?n.tick(y):s!=="grid"&&(o&&!c.reduce&&(c.phase=(c.phase+y*.42)%1),c.tick(y,g,o,1),l.position()),requestAnimationFrame(h)}requestAnimationFrame(h),u("model");let d=(g,y,m,p)=>{if(g!==a&&(a=g,c.input=Kd(g)),s==="flight"){for(let _ of p)r[_.slot]?.frame!==_.frame&&(r[_.slot]=_.frame===g?c.input:Kd(_.frame)),_.pass=r[_.slot];return n.set(c.input,p)}l.set(p),o=m,c.current=y+1,c.set(s,c.input,y+1,!1,o),c.mark(s==="layer"?y+1:0),o||(c.phase=s==="layer"?.75:.08+y*.84/39),c.dirty=!0};return d.pauseFlight=()=>n.play(!1),d.seekLayer=g=>n.seek(g+1+.65),d}var $=i=>document.getElementById(i),el=document.querySelector("meta[name=atlas]").content;el&&af(el);var tl=["Engineer","Scientist","Designer","Strategist","Lead"],Ir=["#54e4cf","#86adff","#c9a0ff","#ffc378","#ff99bf"],Xn=i=>i.toLocaleString("en-US"),Rs=i=>(i*100).toFixed(2)+"%",Ji=$("map"),qn=Ji.getContext("2d"),Ps=await fetch("./manifest.json").then(i=>i.json()),Kt=el?null:await tf(Ps).catch(i=>{throw $("error").textContent=i.message,$("status").textContent="Unavailable",i}),ln=null,ep=[],zu=Ps.counts.expert/10240,Hu=Ps.counts.fixed,E1=Hu+320*zu+2048+2048,ot,Ke,mt,np=!1,$t=!1,Qo=!1,il,nl,Fu,Ou,Bu=!1,ip=0,Ri=!0,ku,St=19,Dr;for(let i=1;i<=40;i++)$("layer").add(new Option(i,i-1));$("layer").value=St;function rp(i){let e=document.createElement("button");e.className="card",e.style.setProperty("--tone",Ir[i]),e.innerHTML='<div class="cardtop"><strong>'+tl[i]+'</strong><span class="right state">Waiting</span><span class="rate">\u2014 tok/s</span></div><div class="answer">No output yet</div>';let t=document.createElement("div");t.className="strip";for(let n=0;n<8;n++)t.append(document.createElement("i"));e.append(t),e.onclick=()=>{let n=Ke===4==(i===4);Ke=i,!mt&&!n&&(jn(),$("cursor").max=Math.max(0,ot[i].frames.length-1),$("cursor").value=0),Tt()},$("cards").append(e),ot[i]={card:e,frames:[],length:0,generated:0}}function jn(){clearInterval(Dr),Dr=null,$("replay").textContent=Kt?"Replay run":"Replay"}function sp(){jn(),$("cards").replaceChildren(),ot=[],Ke=0,mt=!0,il=[],nl=new Set,Fu=new Set,Ou=new Set;for(let i=0;i<Number($("agents").value);i++)rp(i);Lr=new Ns,$("outputTotal").textContent="0",$("longest").hidden=!0,$("speedLabel").textContent="Output tok/s",$("speedLabel").parentElement.title="Combined output in the preceding second of the current phase",$("rows").textContent="0",$("speed").textContent="\u2014",$("coverage").textContent="0 / 10,240",$("unique").textContent="\u2014",$("save").disabled=!0,Tt()}function ap(i,e=!0){let t=Uint8Array.from(atob(i),s=>s.charCodeAt(0)),n=new Int32Array(t.buffer),r=new Float32Array(t.buffer);return Array.from({length:40},(s,a)=>{let o=a*17;return{pairs:Array.from({length:8},(l,u)=>{let f=n[o+u];return e&&nl.add(a*256+f),{id:f,w:r[o+8+u]}}),gate:r[o+16]}})}var Pr,Lr,Ls;function op(i){if(i.error)throw Error(i.error);let{vectors:e,...t}=i;if(il.push(t),i.complete){$("speedLabel").textContent="Peak output tok/s",$("speedLabel").parentElement.title="Highest token count in a one-second window across both phases",$("speed").textContent=Xn(Lr.peak),$("longest").hidden=!1,$("maxOutput").textContent=Xn(Lr.longest);return}if(i.phase){Pr=i.phase==="team"?0:4,Lr.beginPhase(),Pr&&(rp(4),mt&&(Ke=4)),i.lengths.forEach((c,l)=>{ot[Pr+l].length=c,ot[Pr+l].card.title=i.prompts[l]}),$("status").textContent=Pr?"Lead synthesis":"Team running",$("speed").textContent="\u2014",Tt();return}let n=Pr+i.agent,r=ot[n],s=ap(i.routes);Fu.add(i.token),i.lookups.forEach((c,l)=>Ou.add(l+":"+c));let a=rf(r,i);r.frames.push({...t,count:r.generated,rate:r.rate,layers:s,...Kt?{row:Ls}:{vectors:fp(e)}}),a&&($("speed").textContent=Xn(Lr.output(i.elapsed,r.generated)),$("outputTotal").textContent=Xn(Lr.total)),$("rows").textContent=Xn(++Ls),$("coverage").textContent=Xn(nl.size)+" / 10,240";let o=Hu+nl.size*zu+Fu.size*2048+Ou.size*128;$("unique").textContent=(o/1e9).toFixed(3)+"B",$("unique").title=Xn(o)+" logical weights across all agents so far",Tt()}function Tt(){Bu||(Bu=!0,requestAnimationFrame(cp))}function lp(){let i=Math.min(...ot.slice(0,4).map(e=>e.frames.length))-1;i<0||ot.length<2||(Ke===4||Number($("cursor").value)>i)&&(Ke=0,$("cursor").max=ot[0].frames.length-1,$("cursor").value=i)}$("teamPaths").onclick=()=>{Ri=!Ri,$("teamPaths").setAttribute("aria-pressed",Ri),$("teamPaths").textContent=Ri?"All paths":"Solo",Ri&&!mt&&lp(),Tt()};function tp(i,e){for(let t of ep)delete t.vectors;ep=i,i.forEach((t,n)=>t.vectors=e[n]),ln=null,$("status").textContent="Recorded run"}function C1(i){if(i.every(n=>n.vectors))return ln=null,$("status").textContent="Recorded run",!0;let e=Kt.cached(i);if(e)return tp(i,e),!0;let t=i.map(n=>n.row).join(",");return ln===t||(ln=t,$("status").textContent="Loading vectors",Kt.vectors(i).then(n=>{ln===t&&(tp(i,n),Tt())}).catch(n=>{ln===t&&($("error").textContent=n.message+" Reload to retry.",$("status").textContent="Unavailable",jn())})),!1}function R1(i,e){let t=$("tokenPairs"),n=i.length?i:[{slot:Ke,name:e===yn?"Preview":tl[Ke],color:Ir[Ke],frame:e}];t.children.length===n.length&&n.every(({frame:r},s)=>t.children[s].frame===r)||t.replaceChildren(...n.map(({frame:r,slot:s,name:a,color:o})=>{let c=document.createElement("div");c.frame=r,c.style.setProperty("--tone",o);let l=r.predicted>=0,u=l?r.pos===ot[s].length-1?"First output":"Decode":"Prompt";c.innerHTML="<div><strong></strong><span></span></div><div><code></code><b>\u2192</b><code></code></div>",c.querySelector("strong").textContent=a,c.querySelector("span").textContent=r===yn?"Warm-up":u;let[f,h]=c.querySelectorAll("code");function d(g,y,m,p){g.textContent=JSON.stringify(m);let _=document.createElement("small");_.textContent=y+" #"+p,g.append(_),g.title=y+" "+JSON.stringify(m)+" #"+p}return d(f,"In",r.text,r.token),l?d(h,"Out",r.prediction,r.predicted):h.textContent="No output",c}))}function cp(){Bu=!1;let i=ot.slice(0,4),e=Ri&&Ke!==4&&i.length>1&&["model","flight"].includes(ku),t=i.filter(f=>!f.frames.at(-1)?.done);e&&mt&&t.length&&ot[Ke].frames.at(-1)?.done&&(Ke=i.indexOf(t[0]));let n=ot[Ke],r=n.frames,s=r.length;$("cursor").max=Math.max(s-1,0);let a=e&&mt&&t.length?Math.min(...t.map(f=>f.frames.length)):s;mt&&($("cursor").value=a-1);let o=Number($("cursor").value),c=a?r[o]:null;if(Kt&&c){let f=Ke===4?[c]:i.map(h=>h.frames[o]).filter(Boolean);if(!C1(f))return;(Dr||$t&&$("playFlight").textContent==="Pause")&&Kt.prefetch(c)}let l=e&&c?i.map((f,h)=>({frame:f.frames[o],color:Ir[h],name:tl[h],slot:h})).filter(f=>f.frame?.pos===c.pos):[];$("teamPaths").hidden=!c||i.length<2||!["model","flight"].includes(ku),Ke===4&&($("teamPaths").hidden=!0),ot.forEach((f,h)=>{f.card.classList.toggle("active",Ke===h);let d=f.card.lastElementChild,g=nf(f.frames,h,Ke,a?o:-1,mt&&(!e||!t.length||h===4));sf(f,g,!mt),d.hidden=!g,g&&(d.title=(mt?"Latest":"Replay")+" input \xB7 layer "+(St+1)+" \xB7 IDs 0\u2013255",g.layers[St].pairs.forEach(({id:y,w:m},p)=>{let _=d.children[p];_.style.left=y/256*100+"%",_.style.opacity=Math.min(1,.35+m*4),_.title="Expert "+y+" \xB7 "+Rs(m)}))}),$("cursor").style.setProperty("--progress",Rs(o/Math.max(1,s-1))),$("position").textContent=(s?o+1:0)+" / "+s,$("follow").textContent=mt?"Pause":"Latest",$("replay").disabled=!s,$("replay").hidden=$t,$("follow").hidden=$t||!!Kt,$("stripLabel").textContent=(mt?"Latest":"Replay")+" routes \xB7 Layer "+(St+1)+" \xB7 Experts 0\u2013255",$("subject").textContent=c?tl[Ke]:"Preview",$("subject").style.color=Ir[Ke],$("stage").textContent=c?l.length>1?l.length+" tokens \xB7 Step "+(o+1):(o<n.length?"Prompt":"Decode")+" \xB7 320 selections":"The quick brown fox \xB7 warm-up";let u=c||($t?yn:null);if($t&&u&&R1(l,u),$("token").textContent=u?JSON.stringify(u.text)+" #"+u.token+(u.predicted>=0?" \u2192 "+($t?JSON.stringify(u.prediction)+" ":"")+"#"+u.predicted:""):"Waiting for input",$("token").title=$("token").textContent,$("routes").replaceChildren(),$("shared").textContent=c||$t?"Shared gate "+Rs((c||yn).layers[St].gate):"",P1(u),$("counts").textContent=u?Xn(E1)+" logical parameters per input \xB7 Inspect tensors":"Parameter accounting",$("info").textContent=u?"Model layer "+St+" (zero-based) \xB7 model.layers."+St+".mlp.switch_mlp.{gate_proj,up_proj,down_proj}.weight, sliced on axis 0 at the expert IDs above. Each selects "+Xn(zu)+" weights. Includes "+Xn(Hu)+" fixed text weights, one embedding row and 16 n-gram rows. Counts describe logical tensor selection, not physical reads or influence. Team totals include all live agents even when paused.":"",$("lookups").textContent=u?"Input row "+u.token+" \xB7 N-gram rows by head (0\u201315) \xB7 "+u.lookups.join(", "):"",c||$t)for(let{id:f,w:h}of[...(c||yn).layers[St].pairs].sort((d,g)=>g.w-d.w)){let d=document.createElement("div");d.className="route",d.innerHTML="E"+f+"<span>"+Rs(h)+"</span><div></div>",d.lastChild.style.width=Rs(h),d.lastChild.style.background=Ir[Ke],$("routes").append(d)}np?L1(c||yn):Gu(c||yn,St,!!Dr||Qo&&mt&&!!c&&!c.done,l.length>1?l:[])}function P1(i){if($("indices").hidden=!i,!i)return;let e=i.layers[St].pairs.map(n=>n.id),t=$("expertId");if(t.dataset.ids!==e.join(",")){let n=t.value;t.replaceChildren(...e.map(r=>new Option("E"+r,r)),new Option("Shared","shared")),t.dataset.ids=e.join(","),(n==="shared"||e.includes(Number(n)))&&(t.value=n)}up()}function up(){let i=[$("inputIdx"),$("hiddenIdx"),$("outputIdx")];if(i.some(o=>!o.value||!o.validity.valid)){$("weightPath").textContent="Use indices 0\u20132047 for input and output and 0\u2013511 for hidden.";return}let[e,t,n]=i.map(o=>o.valueAsNumber),r=$("expertId").value,s=r==="shared"?"shared_expert":"switch_mlp",a=r==="shared"?"":r+", ";$("weightPath").textContent="model.layers."+St+".mlp."+s+"  \xB7  gate_proj.weight["+a+t+", "+e+"] and up_proj.weight["+a+t+", "+e+"] \u2192 SwiGLU \u2192 down_proj.weight["+a+n+", "+t+"]"}$("indices").oninput=up;function fp(i){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),t=>t.charCodeAt(0));return new Uint16Array(e.buffer,e.byteOffset,42*2048)}var yn=Kt?null:await fetch("/preview.json").then(i=>i.json());yn&&(yn.layers=ap(yn.routes,!1),yn.vectors=fp(yn.vectors));var Gu=Qd((i,e)=>{$t&&i!=="flight"&&!ot?.[Ke]?.frames.length&&(mt=!0),ku=i,i==="flight"&&mt&&Ri&&lp(),$t=i==="flight",$t&&(jn(),mt=!1),np=i==="grid",e!=null&&(St=e,$("layer").value=e),Tt()},i=>{St=i,$("layer").value=i,Tt()},()=>{if(ln!==null)return null;let i=hp(Ri);return i&&(cp(),!0)});function L1(i){let e=Ji.clientWidth,t=Ji.clientHeight,n=Math.min(devicePixelRatio,2);Ji.width=e*n,Ji.height=t*n,qn.scale(n,n),qn.font="11px Plex, monospace";let r=Ir[Ke],s=(e-50)/256,a=ip=(t-24)/40;for(let o=0;o<40;o++){let c=12+o*a;qn.fillStyle=o===St?r+"36":"#172740",qn.fillRect(34,c,s*256,a-.6);for(let{id:l,w:u}of i.layers[o].pairs)qn.fillStyle=r,qn.globalAlpha=Math.min(1,.38+3*u),qn.fillRect(34+l*s,c,Math.max(1,s-.25),a-.5);qn.globalAlpha=1,(o===St||!o||(o+1)%5===0)&&(qn.fillStyle=o===St?r:"#96abc8",qn.fillText(o+1,7,c+a/2+3))}}Ji.onclick=i=>{St=Math.max(0,Math.min(39,Math.floor((i.offsetY-12)/ip))),$("layer").value=St,Tt()};$("layer").onchange=i=>{St=Number(i.target.value),$t&&Gu.seekLayer(St),Tt()};$("cursor").oninput=()=>{jn(),mt=!1,Tt()};$("prev").onclick=()=>{jn(),mt=!1,$("cursor").stepDown(),Tt()};$("next").onclick=()=>{jn(),mt=!1,$("cursor").stepUp(),Tt()};$("follow").onclick=()=>{jn(),mt=!mt,Tt()};$("replay").onclick=()=>{if(Dr){jn(),Tt();return}ot[Ke].frames.length&&(Ke===4&&(Ke=0),mt=!1,$("cursor").value=0,$("replay").textContent="Stop",Tt(),Dr=setInterval(()=>{ln===null&&(hp(!0)||jn(),Tt())},120))};function hp(i){let e=Number($("cursor").value)+1,t=Ke;if(e>=ot[Ke].frames.length){if(!i||Ke===4)return!1;let n=ot.findIndex((r,s)=>s<4&&r.frames.length>e);if(n>=0)t=n;else if(ot[4]?.frames.length)t=4,e=0;else return!1}if(Kt&&$t){let n=t===4?[ot[4].frames[e]]:ot.slice(0,4).map(r=>r.frames[e]).filter(Boolean);if(!Kt.cached(n)){$("status").textContent="Loading vectors";let r=ln=Kt.vectors(n);return r.then(()=>{ln===r&&(ln=null,$("status").textContent="Recorded run")}).catch(s=>{ln===r&&(ln=null,$("status").textContent="Unavailable",$("error").textContent=s.message,Gu.pauseFlight())}),null}}return Ke=t,$("cursor").max=ot[Ke].frames.length-1,$("cursor").value=e,!0}$("save").onclick=()=>{let i=document.createElement("a");i.download="atlas-"+Date.now()+".ndjson",i.href=URL.createObjectURL(new Blob([il.map(e=>JSON.stringify(e)).join(`
`)+`
`])),i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),5e3)};Kt||(document.querySelector("form").onsubmit=async i=>{if(i.preventDefault(),Qo)return;$t&&document.querySelector("[data-view=model]").click(),Qo=!0,Ls=0,sp(),$("error").textContent="",$("status").textContent="Starting";let e=document.querySelectorAll("form input,form button,form select");e.forEach(t=>t.disabled=!0);try{let t=await fetch("/run",{method:"POST",headers:{"X-Atlas-Session":el,"Content-Type":"application/json"},body:JSON.stringify({brief:$("brief").value,agents:$("agents").value,limit:$("limit").value,synthesize:$("lead").checked})});if(!t.ok)throw Error(t.status===409?"A team is already running. Wait for it to finish.":"Reload Atlas and try again.");let n=t.body.pipeThrough(new TextDecoderStream).getReader(),r="";for(;;){let{value:s,done:a}=await n.read();if(a)break;let o=(r+s).split(`
`);r=o.pop();for(let c of o)op(JSON.parse(c))}if(!il.at(-1)?.complete)throw Error("Stream ended early.");$("status").textContent="Complete"}catch(t){$("error").textContent=t.message,$("status").textContent="Stopped"}finally{Qo=!1,Tt(),e.forEach(t=>t.disabled=!1),$("save").disabled=!Ls}});new ResizeObserver(Tt).observe(Ji);sp();if(Kt){Ls=0;for(let t of Kt.events)op(t);mt=!1,Ke=0,$("cursor").max=ot[0].frames.length-1,$("cursor").value=Math.min(...ot.slice(0,4).map(t=>t.frames.length-1),Math.max(...ot.slice(0,4).map(t=>t.length))+15),$("save").disabled=!1,$("rate").value="105";let i=document.createElement("div");i.className="recorded-brief";let e=document.createElement("span");e.textContent="Recorded on Mac \xB7 "+Math.round(Ps.bytes/1e6)+" MB for full replay",i.append(Ps.settings.brief,e),$("error").before(i)}else $("start").disabled=!1,$("status").textContent="Ready";location.hash==="#flight"&&$("flightTab").click();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/icons/activity.mjs:
lucide/dist/esm/icons/arrow-left.mjs:
lucide/dist/esm/icons/arrow-right.mjs:
lucide/dist/esm/icons/arrow-up-right.mjs:
lucide/dist/esm/icons/audio-lines.mjs:
lucide/dist/esm/icons/book-open.mjs:
lucide/dist/esm/icons/box.mjs:
lucide/dist/esm/icons/braces.mjs:
lucide/dist/esm/icons/chart-no-axes-column.mjs:
lucide/dist/esm/icons/check.mjs:
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/chevron-left.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/crosshair.mjs:
lucide/dist/esm/icons/download.mjs:
lucide/dist/esm/icons/external-link.mjs:
lucide/dist/esm/icons/file-text.mjs:
lucide/dist/esm/icons/gauge.mjs:
lucide/dist/esm/icons/grid-2x2.mjs:
lucide/dist/esm/icons/grid-3x3.mjs:
lucide/dist/esm/icons/hash.mjs:
lucide/dist/esm/icons/info.mjs:
lucide/dist/esm/icons/layers.mjs:
lucide/dist/esm/icons/lightbulb.mjs:
lucide/dist/esm/icons/maximize-2.mjs:
lucide/dist/esm/icons/maximize.mjs:
lucide/dist/esm/icons/memory-stick.mjs:
lucide/dist/esm/icons/minimize.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/mouse-pointer-2.mjs:
lucide/dist/esm/icons/mouse.mjs:
lucide/dist/esm/icons/orbit.mjs:
lucide/dist/esm/icons/panel-right-close.mjs:
lucide/dist/esm/icons/panel-right-open.mjs:
lucide/dist/esm/icons/pause.mjs:
lucide/dist/esm/icons/play.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/refresh-cw.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
lucide/dist/esm/icons/scan-search.mjs:
lucide/dist/esm/icons/scan.mjs:
lucide/dist/esm/icons/settings.mjs:
lucide/dist/esm/icons/step-back.mjs:
lucide/dist/esm/icons/step-forward.mjs:
lucide/dist/esm/icons/text-quote.mjs:
lucide/dist/esm/icons/type.mjs:
lucide/dist/esm/icons/waypoints.mjs:
lucide/dist/esm/icons/workflow.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.91.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
