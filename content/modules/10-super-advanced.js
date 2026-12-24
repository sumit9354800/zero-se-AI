// Module 10: Super advanced
import { R, p, h, tip, list, run, rec, todo, quiz, task } from '../blocks';

const lessons = [
{ id: 'scaling', t: ['Scaling: bada model, asli kharcha', 'Scaling: big models, real costs'], m: 30, g: ['ChatGPT jaisa model banane mein kitna lagta hai? Khud hisaab lagao.', 'What does it take to train a model like ChatGPT? Do the sums yourself.'], b: [
  p('Do seedhe formule. Training ka hisaab: ‹FLOPs ≈ 6 × parameters × tokens›. Achha santulan (Chinchilla paper, 2022): har parameter par lagbhag 20 tokens; aaj ke models isse kaafi zyada data lete hain.', 'Two simple formulas. Training work: ‹FLOPs ≈ 6 × parameters × tokens›. A good balance (Chinchilla paper, 2022) is about 20 tokens per parameter; today\'s models use far more data than that.'),
  run(R`
def kharcha(naam, params, tokens, dollar_ghanta=2.5):
    flops = 6 * params * tokens
    gpu = 1e15 * 0.4                 # ek H100 jaisa GPU, 40% asli raftaar (maana hua)
    ghante = flops / gpu / 3600
    print(f"{naam:12} {ghante:>12,.1f} GPU-ghante   USD {ghante * dollar_ghanta:>12,.0f}")

kharcha("Nanha GPT", 66_480, 4e6)
kharcha("GPT-2 124M", 124e6, 10e9)
kharcha("GPT-3 175B", 175e9, 300e9)
kharcha("405B, 15T", 405e9, 15e12)`),
  p('Ye sirf ek safal run ka anumaan hai. Asli kharche mein prayog, data, log aur bijli judti hai. Matlab: GPT-2 size tum khud kar sakte ho, sabse bade wale companies hi karti hain. Tumhara raasta: <b>chhota khud banao (samajh), open model fine-tune karo (kaam)</b>.', 'This is only an estimate for one successful run. Real costs add experiments, data, people and power. So: GPT-2 size is within your reach, the largest are for companies. Your path: <b>build a small one yourself (to understand), fine-tune an open one (to ship)</b>.'),
  h('MoE', 'MoE'),
  p('<b>Mixture of Experts</b>: model mein kai "visheshagya" MLP, par har token ke liye sirf kuch chalte hain. Gyaan bade model ka, kharcha chhote ka.', '<b>Mixture of Experts</b>: many "expert" MLPs, but only a few run for each token. The knowledge of a big model at the cost of a smaller one.'),
  quiz(['Compute fixed hai. Model 2 guna bada kiya to tokens?', 'Compute is fixed. If the model is twice as big, the tokens...'], [['Aadhe karne padenge', 'Must be halved'], ['Double honge', 'Double'], ['Same rahenge', 'Stay the same']], 0, ['‹6 × N × D› fixed hai: N double to D aadha.', '‹6 × N × D› is fixed: N doubles, D halves.'])
]},
{ id: 'inference', t: ['Tez jawab: KV cache', 'Fast answers: the KV cache'], m: 30, g: ['Ek trick jo jawab ko kai guna tez karti hai.', 'One trick that makes answers many times faster.'], b: [
  p('Har naya token banane ke liye poore text ka K aur V dobara nikaalna fizool hai: purane tokens to badle hi nahi. Unhe <b>cache</b> mein rakho, sirf naye token ka nikaalo.', 'Recomputing K and V for the whole text at each new token is wasteful: the old tokens have not changed. Keep them in a <b>cache</b> and compute only the new one.'),
  run(R`
prompt, naye = 1000, 200
bina = sum(prompt + i for i in range(naye))      # har baar sab dobara
cache = prompt + naye - 1                        # har token ek hi baar
print("bina cache:", bina, "tokens process")
print("cache se:  ", cache, "tokens process")
print("fark:", round(bina / cache), "guna")

# cache ki keemat: memory
layers, kv_heads, head_dim, bytes_ = 32, 8, 128, 2
per_token = 2 * layers * kv_heads * head_dim * bytes_
print("8000 tokens ka cache:", round(per_token * 8000 / 1e9, 2), "GB")`),
  p('Isliye pehla shabd aane mein thodi der lagti hai (prompt padhna = <b>prefill</b>), phir baaki tez aate hain (<b>decode</b>).', 'This is why the first word takes a moment (reading the prompt = <b>prefill</b>) and the rest come quickly (<b>decode</b>).'),
  h('Aur tareeke', 'More tricks'),
  list(['<b>Batching</b>: kai users ek saath GPU par (vLLM ka continuous batching)', '<b>Batching</b>: many users on the GPU together (continuous batching in vLLM)'], ['<b>Speculative decoding</b>: chhota model tez-tez andaaza lagaye, bada ek saath jaanche', '<b>Speculative decoding</b>: a small model guesses quickly, the large one checks in one go'], ['<b>Quantization</b>: 4-bit weights', '<b>Quantization</b>: 4-bit weights'], ['<b>Prompt caching</b>: same system prompt ka cache sab ke liye', '<b>Prompt caching</b>: share the cache of an identical system prompt']),
  quiz(['KV cache kis cheez ke badle speed deta hai?', 'What does a KV cache trade for speed?'], [['Accuracy', 'Accuracy'], ['Memory', 'Memory'], ['Security', 'Security']], 1, ['Jawab bilkul wahi rehta hai, bas memory lagti hai.', 'The answer is identical; it just uses memory.']),
  task({ q: ['‹cache_gb(layers, heads, dim, tokens)›: KV cache kitne GB, har number 2 bytes, K aur V dono. 2 decimal.', '‹cache_gb(layers, heads, dim, tokens)›: KV cache size in GB, 2 bytes per number, both K and V. 2 decimals.'], start: R`
def cache_gb(layers, heads, dim, tokens):
    pass

print(cache_gb(32, 8, 128, 8000))`, tests: [['cache_gb(32, 8, 128, 8000)', '1.05'], ['cache_gb(80, 8, 128, 100000)', '32.77']], hint: ['2 (K,V) × layers × heads × dim × 2 bytes × tokens.', '2 (K,V) × layers × heads × dim × 2 bytes × tokens.'], sol: R`
def cache_gb(layers, heads, dim, tokens):
    return round(2 * layers * heads * dim * 2 * tokens / 1e9, 2)

print(cache_gb(32, 8, 128, 8000))` })
]},
{ id: 'distributed', t: ['Kai GPU par training', 'Training on many GPUs'], m: 25, g: ['Jab model ya data ek GPU mein na samaaye.', 'When the model or the data does not fit on one GPU.'], b: [
  list(['<b>Data parallel</b>: har GPU par model ki copy, data alag. Har step par gradients ka average. Sabse aasaan, yahin se shuru karo.', '<b>Data parallel</b>: a copy of the model on each GPU, different data. Average the gradients every step. The easiest; start here.'], ['<b>FSDP / ZeRO</b>: weights bhi GPUs mein baant do, zaroorat par ikattha karo.', '<b>FSDP / ZeRO</b>: split the weights across GPUs too and gather them when needed.'], ['<b>Tensor parallel</b>: ek hi matrix ke tukde alag GPU par.', '<b>Tensor parallel</b>: pieces of one matrix on different GPUs.'], ['<b>Pipeline parallel</b>: layer 1-10 ek GPU par, 11-20 doosre par.', '<b>Pipeline parallel</b>: layers 1 to 10 on one GPU, 11 to 20 on another.']),
  p('Ye code 2 processes par chalta hai, GPU ke bina bhi. Dono ka data alag tha, phir bhi ant mein weights same: kyunki gradients har step par mil gaye.', 'This runs on 2 processes, even without a GPU. Each had different data, yet the weights end up equal, because gradients were shared at every step.'),
  rec('ddp'),
  h('Memory bachane ke tareeke', 'Ways to save memory'),
  list(['<b>Mixed precision</b> (bf16): 32 ki jagah 16 bit, lagbhag double raftaar', '<b>Mixed precision</b> (bf16): 16 bits in place of 32, nearly twice as fast'], ['<b>Gradient accumulation</b>: 4 chhote batch ke gradient jodo, phir ek step', '<b>Gradient accumulation</b>: add gradients of 4 small batches, then take one step'], ['<b>Gradient checkpointing</b>: beech ke hisaab bhool jao, backward mein dobara karo. Memory kam, time zyada', '<b>Gradient checkpointing</b>: forget intermediate results and redo them in the backward pass. Less memory, more time']),
  quiz(['Ek GPU hai, batch 64 nahi samaata, 16 samaata hai. 64 jaisa asar?', 'One GPU; batch 64 does not fit but 16 does. How to get the effect of 64?'], [['Gradient accumulation, 4 baar', 'Gradient accumulation, 4 times'], ['lr 4 guna', '4 times the lr'], ['Namumkin', 'Impossible']], 0, ['4 × 16 = 64: gradients jodo, phir ‹step›.', '4 × 16 = 64: add gradients, then ‹step›.'])
]},
{ id: 'reasoning', t: ['RL aur sochne wale models', 'RL and models that reason'], m: 35, g: ['Jawab dikhaye bina sikhana: sirf shabaash ya nahi.', 'Teaching without showing answers: only a well done, or not.'], b: [
  p('SFT mein hum sahi jawab dikhate hain. <b>Reinforcement learning</b> mein model khud koshish karta hai aur sirf <b>reward</b> milta hai. Achhi koshish ka chance badhao, buri ka ghatao. Yahan model ko nahi pata kaunsa tareeka behtar hai, wo khud dhoondhega:', 'In SFT we show the right answer. In <b>reinforcement learning</b> the model tries by itself and gets only a <b>reward</b>. Raise the chance of good tries, lower that of bad ones. Here the model does not know which method is better; it finds out:'),
  run(R`
import math, random
random.seed(0)
tareeke = ["seedha jawab", "step-by-step socho", "tukka"]
sach_mein = [0.4, 0.9, 0.1]              # har tareeke ka asli success rate (model ko nahi pata)
z = [0.0, 0.0, 0.0]                      # logits

def softmax(z):
    e = [math.exp(x) for x in z]
    return [x / sum(e) for x in e]

avg = 0.0
for step in range(2001):
    p = softmax(z)
    a = random.choices([0, 1, 2], weights=p)[0]             # koshish
    reward = 1 if random.random() < sach_mein[a] else 0     # shabaash ya nahi
    avg += 0.02 * (reward - avg)                            # aam taur par kitna milta hai
    for i in range(3):                                      # policy gradient
        z[i] += 0.1 * (reward - avg) * ((1 if i == a else 0) - p[i])
    if step % 500 == 0:
        print(step, [round(x, 2) for x in softmax(z)])
print("seekha:", tareeke[z.index(max(z))])`),
  p('<b>Reasoning models</b> isi tarah bante hain: maths aur code ke sawaal do jinka jawab <b>jaancha</b> ja sake, model lamba soch kar likhe, sahi nikla to reward. "Ruko, dobara check karta hoon" jaisi aadatein khud ubhar aati hain. (GRPO, PPO naam ke tareeke isi formule ke behtar roop hain.)', '<b>Reasoning models</b> are made this way: give maths and coding problems whose answers can be <b>checked</b>, let the model write long thoughts, and reward it when right. Habits such as "wait, let me check again" emerge on their own. (Methods called GRPO and PPO are refined versions of this formula.)'),
  tip('<b>Reward hacking</b>: model wahi karega jiska inaam hai, wo nahi jo tum chahte the. "Tests pass karo" bola to wo tests hi badal sakta hai. Naap sochkar banao.', '<b>Reward hacking</b>: a model does what is rewarded, not what you meant. Say "make the tests pass" and it may edit the tests. Design your measure with care.'),
  quiz(['RL ke liye kaunsa kaam sabse aasaan hai?', 'Which task suits RL best?'], [['Achhi kavita', 'A good poem'], ['Maths jiska jawab jaancha ja sake', 'Maths with a checkable answer'], ['Zindagi ki salah', 'Life advice']], 1, ['Reward pakka aur sasta hona chahiye.', 'The reward must be certain and cheap.'])
]},
{ id: 'papers', t: ['Research paper padhna aur aage', 'Reading papers and what comes next'], m: 30, g: ['Ab tumhe course ki nahi, aadat ki zaroorat hai.', 'You no longer need a course. You need a habit.'], b: [
  h('Paper teen baar padho', 'Read a paper three times'),
  list(['<b>10 minute</b>: title, abstract, figures, conclusion. Kaam ka hai?', '<b>10 minutes</b>: title, abstract, figures, conclusion. Is it useful?'], ['<b>1 ghanta</b>: method aur results. Maths chhod kar idea pakdo', '<b>1 hour</b>: method and results. Skip the maths, catch the idea'], ['<b>1 din</b>: chhota version khud code karo. Tabhi samajh aata hai', '<b>1 day</b>: code a small version. Only then do you understand']),
  h('Is order mein padho', 'Read them in this order'),
  list(['Attention Is All You Need (2017): transformer', 'Attention Is All You Need (2017): the transformer'], ['GPT-2 aur GPT-3 papers (2019, 2020): scale ka asar', 'GPT-2 and GPT-3 papers (2019, 2020): what scale does'], ['LoRA (2021)', 'LoRA (2021)'], ['InstructGPT (2022): RLHF, ChatGPT ki neev', 'InstructGPT (2022): RLHF, the base of ChatGPT'], ['Chinchilla (2022): kitna data, kitna model', 'Chinchilla (2022): how much data, how large a model'], ['ReAct (2022): agents', 'ReAct (2022): agents'], ['DPO (2023) aur DeepSeek-R1 (2025): preference aur reasoning', 'DPO (2023) and DeepSeek-R1 (2025): preferences and reasoning']),
  h('Portfolio: ye chaar banao', 'Portfolio: build these four'),
  todo(['Apni language ke text par 10M parameter ka GPT, blog ke saath', 'A 10M-parameter GPT on text in your language, with a blog post'], ['Apne notes par RAG bot, 50 sawaalon ke eval ke saath', 'A RAG bot over your own notes, with a 50-question eval'], ['Voice wala Jarvis, 5 tools ke saath, live link', 'A voice Jarvis with 5 tools and a live link'], ['Ek paper ka chhota version, GitHub par', 'A small version of one paper, on GitHub']),
  h('AI se tez kahan ban sakte ho?', 'Where can you beat AI?'),
  p('Speed ya yaaddaasht mein nahi. Par <b>sahi sawaal chunna</b>, <b>galti sunghna</b>, aur <b>asli duniya mein jaanchna</b>: yahan insaan aage hai. Dimaag Gym mein roz 10 minute "AI ki galti pakdo" khelo. Jo AI ke jawab par shak karna jaanta hai, AI uske liye auzaar hai. Jo nahi jaanta, wo AI ka auzaar hai.', 'Not in speed or memory. But in <b>choosing the right question</b>, <b>smelling a mistake</b> and <b>checking against the real world</b>, people lead. Play "Catch the AI" in the Brain Gym for 10 minutes a day. If you know how to doubt an AI answer, AI is your tool. If not, you are its tool.'),
  quiz(['Naya paper: "humara model GPT se behtar". Pehla sawaal?', 'A new paper: "our model beats GPT". Your first question?'], [['Kitne parameters?', 'How many parameters?'], ['Kis test par, aur kya test data training mein to nahi tha?', 'On which test, and was the test data in training?'], ['Kisne likha?', 'Who wrote it?']], 1, ['Benchmark contamination sabse aam dhokha hai.', 'Benchmark contamination is the most common trap.'])
]}
];

const mod = {
  t: ["Super advanced", "Super advanced"],
  d: ["Scaling, KV cache, multi-GPU, RL, research papers.", "Scaling, KV cache, multi-GPU, RL, research papers."],
  out: ["Research samajhna", "Understand research"],
  lessons
};
export default mod;
