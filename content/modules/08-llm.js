// Module 8: LLMs from scratch
import { R, p, h, tip, list, run, rec, fig, todo, quiz, task } from '../blocks';

const lessons = [
{ id: 'llm-andar', t: ['LLM ke andar ek safar', 'A journey inside an LLM'], m: 25, g: ['Sawaal jaata hai, jawab aata hai. Beech mein kya hota hai, asli model par dekho.', 'A question goes in, an answer comes out. See what happens between, on a real model.'], b: [
  p('Is website ke andar ek asli GPT chal raha hai: <b>Nanha GPT</b>. 66,480 parameters, 2 layers, 3 attention heads, 173 shabdon ki vocabulary. GPT-2, GPT-3 aur aaj ke bade LLM isi dhaanche ke bade roop hain. Step dabate jao:', 'A real GPT runs inside this website: <b>Nanha GPT</b> ("tiny GPT"). 66,480 parameters, 2 layers, 3 attention heads, a 173-word vocabulary. GPT-2, GPT-3 and today\'s large LLMs are bigger versions of this layout. Step through it:'),
  fig('xray'),
  h('Paanch kadam, baar-baar', 'Five steps, again and again'),
  list(['<b>Tokenize</b>: text ko tukdon aur unke number mein badlo', '<b>Tokenize</b>: turn text into pieces and their numbers'], ['<b>Embed</b>: har token ko ek vector do (matlab + jagah)', '<b>Embed</b>: give each token a vector (meaning + position)'], ['<b>Transformer blocks</b>: attention se baatcheet, MLP se soch', '<b>Transformer blocks</b>: attention to talk, MLP to think'], ['<b>Probabilities</b>: vocabulary ke har shabd ka chance', '<b>Probabilities</b>: a chance for every word in the vocabulary'], ['<b>Chuno, jodo, dohrao</b>', '<b>Pick, append, repeat</b>']),
  h('Kitna bada', 'How big'), fig('sizes'),
  quiz(['LLM jawab "sochta" kahan rakhta hai?', 'Where does an LLM keep what it knows?'], [['Ek database mein', 'In a database'], ['Weights mein', 'In its weights'], ['Google mein', 'On Google']], 1, ['Koi file ya table nahi. Gyaan weights mein phaila hua hai, isliye wo kabhi galat bhi yaad karta hai.', 'There is no file or table. Knowledge is spread through the weights, which is why it sometimes misremembers.'])
]},
{ id: 'tokenizer', t: ['Tokenizer: BPE khud banao', 'Tokenizer: build BPE yourself'], m: 40, g: ['Text ko tukdon mein todna. ChatGPT ka pehla kadam.', 'Splitting text into pieces. The first step of ChatGPT.'], b: [
  p('Poore shabd rakho to vocabulary khatam nahi hogi (har naya naam, har typo). Akshar rakho to text bahut lamba ho jaata hai. Beech ka raasta <b>BPE</b>: aksharon se shuru karo, aur jo jodi sabse zyada baar saath aaye use ek token bana do. Dohrao.', 'Keep whole words and the vocabulary never ends (each new name, each typo). Keep letters and the text gets very long. <b>BPE</b> is the middle way: start with letters, and merge the pair that appears together most often into one token. Repeat.'),
  fig('bpe'),
  run(R`
text = "chai chai chaiwala chalo chalta chaand"
words = [list(w) + ["_"] for w in text.split()]      # _ = shabd khatam

def merge(words, pair):
    out = []
    for w in words:
        i, new = 0, []
        while i < len(w):
            if i + 1 < len(w) and (w[i], w[i + 1]) == pair:
                new.append(w[i] + w[i + 1])
                i += 2
            else:
                new.append(w[i])
                i += 1
        out.append(new)
    return out

for step in range(5):
    count = {}
    for w in words:
        for pair in zip(w, w[1:]):
            count[pair] = count.get(pair, 0) + 1
    best = max(count, key=count.get)
    words = merge(words, best)
    print(step + 1, "jodo", best, count[best], "baar")
print(words)`),
  p('Isi wajah se LLM "strawberry mein kitne r" par atakta hai: use akshar dikhte hi nahi, sirf tukde dikhte hain. Aur Hindi mein aksar English se zyada tokens lagte hain, isliye wo API par mehngi padti hai.', 'This is why LLMs stumble on "how many r in strawberry": they never see letters, only pieces. And Hindi usually takes more tokens than English, so it costs more on an API.'),
  quiz(['Vocabulary badi karne se kya hota hai?', 'What does a larger vocabulary do?'], [['Text mein kam tokens, par model ki pehli aur aakhri layer badi', 'Fewer tokens per text, but larger first and last layers'], ['Kuch fark nahi', 'Nothing changes'], ['Model khud samajhdaar ho jaata hai', 'The model becomes smart by itself']], 0, ['Har cheez ki keemat hai. Bade models mein aam taur par 32,000 se 2,00,000+ tokens hote hain.', 'Everything has a price. Large models usually have 32,000 to 200,000+ tokens.']),
  task({ q: ['‹top_pair(words)›: sabse zyada aane wali padosi jodi (tuple) do. ‹words› token lists ki list hai.', '‹top_pair(words)›: return the most frequent neighbouring pair (a tuple). ‹words› is a list of token lists.'], start: R`
def top_pair(words):
    pass

print(top_pair([["a", "b", "c"], ["a", "b"]]))`, tests: [['top_pair([["a", "b", "c"], ["a", "b"]])', "('a', 'b')"], ['top_pair([["x", "y", "x", "y"], ["y", "x"], ["x", "y"]])', "('x', 'y')"]], hint: ['Ginti ka pattern, key ‹(w[i], w[i+1])›.', 'The counting pattern with key ‹(w[i], w[i+1])›.'], sol: R`
def top_pair(words):
    count = {}
    for w in words:
        for pair in zip(w, w[1:]):
            count[pair] = count.get(pair, 0) + 1
    return max(count, key=count.get)

print(top_pair([["a", "b", "c"], ["a", "b"]]))` })
]},
{ id: 'embeddings', t: ['Embeddings: matlab ke numbers', 'Embeddings: numbers for meaning'], m: 25, g: ['Model ko kaise pata ki chai aur coffee milte-julte hain?', 'How does a model know that chai and coffee are alike?'], b: [
  p('Har token ko numbers ki ek list milti hai, jo shuru mein random hoti hai. Training mein jo shabd <b>ek jaisi jagah</b> aate hain, unke vectors paas khisak jaate hain. Ye Nanha GPT ke asli embeddings hain. Kisi shabd ko dabao aur uske padosi dekho:', 'Each token gets a list of numbers, random at first. In training, words that appear in <b>similar places</b> drift together. These are the real embeddings of Nanha GPT. Tap a word to see its neighbours:'),
  fig('embed'),
  p('Kisi ne nahi bataya ki riya, zoya aur rani ek jaise naam hain, ya "peeta" aur "peete" rishtedaar. Sirf "agla shabd batao" khelte-khelte ye ban gaya. Par "chai" dabao: "python" bhi paas hai! Is chhote model ne dono ko bas kriya se pehle wali jagah par dekha hai. Zyada aur alag-alag text milta to wo door ho jaate. (48 dimensions ko 2 mein dabaya gaya hai, isliye map par doori thodi adhoori hai. Padosiyon ki list asli 48 dimensions se hai.)', 'Nobody told it that riya, zoya and rani are names of a kind. It fell out of playing "guess the next word". But tap "chai": "python" is close as well! This tiny model has only seen both sitting before a verb. With more varied text they would move apart. (48 dimensions are squashed into 2, so distances on the map are approximate. The neighbour list uses all 48.)'),
  h('Position bhi chahiye', 'Position matters too'),
  p('"Kutte ne aadmi ko kaata" aur "Aadmi ne kutte ko kaata" mein wahi shabd hain. Isliye har jagah ka bhi ek vector hota hai: ‹x = tok[id] + pos[i]›. Naye models <b>RoPE</b> use karte hain, jo jagah ko vector ghuma kar batata hai.', '"Dog bites man" and "man bites dog" have the same words. So each position has a vector as well: ‹x = tok[id] + pos[i]›. Newer models use <b>RoPE</b>, which encodes position by rotating vectors.'),
  quiz(['Do shabdon ke embeddings paas hain. Iska matlab?', 'Two words have nearby embeddings. This means they...'], [['Dono ki spelling milti hai', 'Are spelled alike'], ['Dono milte-julte sandarbh mein aate hain', 'Appear in similar contexts'], ['Dono ek hi language ke hain', 'Are from the same language']], 1, ['"Garam" aur "thanda" bhi paas ho sakte hain: ulta matlab, par jagah ek jaisi.', '"Hot" and "cold" can be close as well: opposite meaning, same kind of place.'])
]},
{ id: 'attention', t: ['Attention: dil ki baat', 'Attention: the heart of it'], m: 50, g: ['Har token poochta hai: mere kaam ka kaun hai? 2017 ka wo idea jisne sab badal diya.', 'Each token asks: who here matters to me? The 2017 idea that changed everything.'], b: [
  p('"riya roz garam chai ___". Agla shabd "peeti" ya "banati" hoga, "peeta" nahi, kyunki riya. Yaani model ko 4 shabd peeche dekhna padega. Neeche asli attention dekho: aakhri token kis ko kitna dekh raha hai. Shabd, layer aur head badlo.', '"riya roz garam chai ___". The next word is "peeti" or "banati", not "peeta", because of riya. So the model must look back 4 words. Below is real attention: how strongly the last token looks at each one. Change the word, layer and head.'),
  fig('attn'),
  h('Query, Key, Value', 'Query, Key, Value'),
  list(['<b>Query</b>: main kya dhoondh raha hoon?', '<b>Query</b>: what am I looking for?'], ['<b>Key</b>: mere paas kya hai? (naam ki takhti)', '<b>Key</b>: what do I have? (a name tag)'], ['<b>Value</b>: chuna gaya to main ye dunga', '<b>Value</b>: if chosen, this is what I give']),
  p('Query aur har key ka dot product = kitna mel. Softmax se inhe hisse banao (jod 1). Un hisson se values ka mixture lo. Bas. <b>Mask</b>: aage ke tokens ka score −∞, taaki model bhavishya na dekhe.', 'Dot the query with every key = how well they match. Softmax turns these into shares (adding to 1). Mix the values by those shares. That is all. <b>Mask</b>: future tokens get a score of −∞ so the model cannot peek ahead.'),
  run(R`
import math

def softmax(z):
    m = max(z)
    e = [math.exp(x - m) for x in z]
    return [x / sum(e) for x in e]

def attention(Q, K, V):
    out = []
    d = len(K[0])
    for i, q in enumerate(Q):
        score = [sum(a * b for a, b in zip(q, k)) / math.sqrt(d) for k in K[:i + 1]]   # sirf peeche
        w = softmax(score)
        print("token", i, "ka dhyaan:", [round(x, 2) for x in w])
        out.append([round(sum(w[j] * V[j][c] for j in range(i + 1)), 2) for c in range(len(V[0]))])
    return out

#      riya     chai     ___
K = [[4, 0], [0, 4], [1, 1]]
Q = [[1, 0], [0, 1], [3, 0]]        # teesra token "kaun?" pooch raha hai
V = [[1, 0], [0, 1], [0, 0]]
print(attention(Q, K, V))`),
  p('‹√d› se divide kyun? d bada ho to dot product bahut bade ho jaate hain, softmax ek par atak jaata hai aur gradient mar jaata hai. <b>Multi-head</b>: ye kaam kai baar parallel, har head alag cheez dhoondhta hai (koi karta, koi kriya).', 'Why divide by ‹√d›? With large d the dot products get huge, softmax locks on to one token and gradients die. <b>Multi-head</b>: do this several times in parallel, each head hunting for something different (one the subject, one the verb).'),
  tip('Attention ki tasveer ek ishaara hai, poora sach nahi. Model kyun aisa bola, ye sirf attention dekh kar pakka nahi kaha ja sakta.', 'An attention picture is a clue, not the whole truth. You cannot be certain why a model said something from attention alone.'),
  quiz(['Context 4 guna lambi. Attention ka hisaab kitna?', 'Context becomes 4 times longer. How much more attention work?'], [['4 guna', '4 times'], ['8 guna', '8 times'], ['16 guna', '16 times']], 2, ['Har token har token ko dekhta hai: n².', 'Every token looks at every token: n².']),
  task({ q: ['‹attend(q, K, V)›: ek query ke liye weighted value do (softmax, ‹√d› ke saath), har number 2 decimal.', '‹attend(q, K, V)›: the weighted value for one query (softmax, with ‹√d›), each number to 2 decimals.'], start: R`
import math

def attend(q, K, V):
    pass

print(attend([1, 0], [[9, 0], [0, 9]], [[1, 0], [0, 1]]))`, tests: [['attend([1, 0], [[9, 0], [0, 9]], [[1, 0], [0, 1]])', '[1.0, 0.0]'], ['attend([0, 0], [[1, 2], [3, 4]], [[10], [20]])', '[15.0]'], ['attend([1, 1], [[1, 0], [1, 1]], [[1], [2]])', '[1.67]']], hint: ['score → softmax → values ka weighted jod.', 'score → softmax → weighted sum of values.'], sol: R`
import math

def attend(q, K, V):
    s = [sum(a * b for a, b in zip(q, k)) / math.sqrt(len(q)) for k in K]
    e = [math.exp(x) for x in s]
    w = [x / sum(e) for x in e]
    return [round(sum(w[j] * V[j][c] for j in range(len(V))), 2) for c in range(len(V[0]))]

print(attend([1, 0], [[9, 0], [0, 9]], [[1, 0], [0, 1]]))` })
]},
{ id: 'gpt-code', t: ['Poora GPT, scratch se', 'A complete GPT from scratch'], m: 75, g: ['Yehi wo code hai jisse is website ka Nanha GPT bana. Har line tum samajh sakte ho.', 'This is the code that built the Nanha GPT in this site. You can understand each line.'], b: [
  p('Ab saare tukde jodo. Ek <b>block</b> = attention (tokens baat karte hain) + MLP (har token akele sochta hai), dono ke saath LayerNorm aur residual. Aise kai block, upar embeddings, neeche ek linear layer. 47 line.', 'Now join the pieces. One <b>block</b> = attention (tokens talk) + MLP (each token thinks alone), each with LayerNorm and a residual. Stack blocks, put embeddings at the start and a linear layer at the end. 47 lines.'),
  fig('blocks'), rec('model'),
  h('Shape ka safar', 'The journey of shapes'),
  p('‹(B, T)› ids → ‹(B, T, 48)› vectors → har block ke baad wahi shape → ‹(B, T, vocab)› scores. B = batch, T = tokens. Target wahi text hai, ek kadam aage khiska hua: har jagah model agla token batane ki practice karta hai.', '‹(B, T)› ids → ‹(B, T, 48)› vectors → same shape after each block → ‹(B, T, vocab)› scores. B = batch, T = tokens. The target is the same text shifted by one: at each position the model practises guessing the next token.'),
  h('Train karo', 'Train it'),
  p('‹data.txt› mein koi bhi text daalo: apni diary, WhatsApp chat ka export, kahaniyan. Ye output mere asli run ka hai, CPU par:', 'Put any text in ‹data.txt›: your diary, stories, your own chat export. This output is from a real run on a CPU:'),
  rec('train_gpt'),
  p('Loss 5.08 (andha tukka) se 1.38 tak. Ye likhe hue sentence kisi ne nahi likhe the, model ne banaye.', 'Loss went from 5.08 (blind guessing) to 1.38. Nobody wrote those sentences; the model made them.'),
  todo(['Dono files ek folder mein rakho, apna ‹data.txt› daalo (kam se kam 1 lakh shabd achhe rahenge)', 'Put both files in one folder with your own ‹data.txt› (100,000 words or more works well)'], ['‹python train.py› chalao', 'Run ‹python train.py›'], ['‹layers=4, d=128, heads=4› karo aur Colab GPU par farq dekho', 'Try ‹layers=4, d=128, heads=4› on a Colab GPU and compare'], ['Word ki jagah apna BPE tokenizer lagao', 'Swap the word split for your own BPE tokenizer'], ['Aage: Andrej Karpathy ka nanoGPT padho. Ab wo samajh aayega', 'Next: read nanoGPT by Andrej Karpathy. It will make sense now']),
  quiz(['‹masked_fill(aage, -inf)› hata do to kya hoga?', 'What if you remove ‹masked_fill(aage, -inf)›?'], [['Training loss bahut kam, par likhna bekaar', 'Training loss gets very low, but writing is useless'], ['Kuch nahi', 'Nothing'], ['Model tez seekhega aur achha likhega', 'It learns faster and writes better']], 0, ['Model aage ka jawab dekh kar nakal karega. Likhte waqt aage kuch hota hi nahi.', 'It copies the answer from the future. When writing, there is no future to copy.'])
]},
{ id: 'sampling', t: ['Sampling: jawab chunna', 'Sampling: choosing the answer'], m: 25, g: ['Wahi model, alag mizaaj. Temperature aur top-k se khelo.', 'Same model, different mood. Play with temperature and top-k.'], b: [
  p('Model sirf chances deta hai. Shabd chunna hamara kaam hai. Hamesha sabse upar wala lo (<b>greedy</b>) to boring aur dohraav wala. Ye asli Nanha GPT ke chances hain:', 'The model only gives chances. Choosing is up to us. Always taking the top one (<b>greedy</b>) is dull and repetitive. These are real chances from Nanha GPT:'),
  fig('sample'),
  list(['<b>Temperature</b>: logits ko isse divide karo. 0.2 = pakka, 1 = jaisa hai, 1.5 = bhatakta', '<b>Temperature</b>: divide the logits by it. 0.2 = certain, 1 = as is, 1.5 = wandering'], ['<b>Top-k</b>: sirf upar ke k shabd rakho', '<b>Top-k</b>: keep only the top k words'], ['<b>Top-p</b>: upar se utne shabd rakho jinka jod p (jaise 0.9) ho jaaye', '<b>Top-p</b>: keep words from the top until they add up to p (say 0.9)']),
  tip('Code, maths ya data nikaalna ho to temperature kam. Kahani ya ideas chahiye to thoda zyada.', 'For code, maths or extracting data use a low temperature. For stories and ideas go a little higher.'),
  quiz(['Temperature 0 ke paas. Model...', 'Temperature near 0. The model...'], [['Sach hi bolta hai', 'Always tells the truth'], ['Lagbhag hamesha wahi jawab deta hai', 'Gives nearly the same answer each time'], ['Band ho jaata hai', 'Stops working']], 1, ['Pakka hona aur sahi hona alag baatein hain. Kam temperature par bhi galat ho sakta hai.', 'Certain is not the same as correct. It can still be wrong at low temperature.']),
  task({ q: ['‹top_p(probs, p)›: dict ‹{shabd: chance}› se bade se chhote chuno jab tak jod p ya zyada na ho. Chune hue shabdon ki list do.', '‹top_p(probs, p)›: from ‹{word: chance}› pick from the largest until the total is p or more. Return the list of picked words.'], start: R`
def top_p(probs, p):
    pass

print(top_p({"chai": 0.6, "coffee": 0.3, "juice": 0.1}, 0.8))`, tests: [['top_p({"chai": 0.6, "coffee": 0.3, "juice": 0.1}, 0.8)', "['chai', 'coffee']"], ['top_p({"a": 0.2, "b": 0.8}, 0.5)', "['b']"]], hint: ['‹sorted(probs, key=probs.get, reverse=True)› par ghoomo, jod rakhte jao.', 'Loop over ‹sorted(probs, key=probs.get, reverse=True)› with a running total.'], sol: R`
def top_p(probs, p):
    chune, total = [], 0
    for w in sorted(probs, key=probs.get, reverse=True):
        chune.append(w)
        total += probs[w]
        if total >= p:
            break
    return chune

print(top_p({"chai": 0.6, "coffee": 0.3, "juice": 0.1}, 0.8))` })
]},
{ id: 'chat-model', t: ['Text model se ChatGPT tak', 'From text model to ChatGPT'], m: 35, g: ['Sirf padha hua model sawaal ka jawab nahi deta. Use assistant kaise banate hain?', 'A model that has only read does not answer questions. How do you make it an assistant?'], b: [
  p('Dono taraf <b>wahi Nanha GPT</b> hai. Left wale ne sirf text padha hai (pretraining). Right wale ko uske baad sawaal-jawab dikhaye gaye (fine-tuning). Ek hi sawaal dono se poochho:', 'Both sides are <b>the same Nanha GPT</b>. The left has only read text (pretraining). The right was then shown questions and answers (fine-tuning). Ask both the same thing:'),
  fig('basechat'),
  p('Left wala sawaal ke baad aur sawaal likhta hai, kyunki uske padhe hue text mein sawaalon ke baad sawaal aate the. Wo bewakoof nahi, bas use "assistant" banna sikhaya nahi gaya.', 'The left one answers a question with more questions, because in the text it read, questions were followed by questions. It is not stupid; it was never taught to be an assistant.'),
  h('Teen padaav', 'Three stages'),
  list(['<b>1. Pretraining</b>: bahut bada text, "agla token batao". Mahine aur crores. Gyaan yahin aata hai.', '<b>1. Pretraining</b>: enormous text, "guess the next token". Months and millions. Knowledge comes from here.'], ['<b>2. SFT</b> (supervised fine-tuning): achhi baatcheet ke hazaaron namoone. Tameez aur format yahan se.', '<b>2. SFT</b> (supervised fine-tuning): thousands of good example conversations. Manners and format come from here.'], ['<b>3. RLHF / DPO</b>: do jawab, insaan ya AI bataye kaunsa behtar. Model behtar wale ki taraf jhukta hai.', '<b>3. RLHF / DPO</b>: two answers, a person or an AI says which is better. The model leans towards the better one.']),
  h('SFT ka raaz: loss sirf jawab par', 'The secret of SFT: loss only on the answer'),
  run(R`
tokens = ["<user>", "ai", "kya", "hai", "?", "<ai>", "ai", "data", "se", "seekhta", "hai", "<end>"]
target = tokens[1:]
seekho = False
for inp, out in zip(tokens, target):
    if inp == "<ai>":
        seekho = True
    print(f"{inp:8} -> {out:8}", "seekho" if seekho else "ignore (-1)")`),
  p('Asli LLM mein bhi ‹<user>› aur ‹<ai>› jaise special tokens hote hain. "System prompt" bhi bas sabse upar rakha text hai.', 'Real LLMs use special tokens like ‹<user>› and ‹<ai>› too. A "system prompt" is just text placed at the very top.'),
  h('Hallucination kyun?', 'Why do they hallucinate?'),
  p('Model ka kaam <b>sahi lagne wala</b> agla token dena hai, sach dena nahi. Right wale se poochho: "suraj kahan se nikalta hai ?" sahi. Phir "aam kahan se nikalta hai ?" Poore bharose se kuch bhi bol dega. Ilaaj: use source do (RAG), tools do, aur "mujhe nahi pata" bolna sikhao.', 'The model\'s job is a <b>plausible</b> next token, not a true one. Ask the right one "suraj kahan se nikalta hai ?" (where does the sun rise): correct. Now "aam kahan se nikalta hai ?" (where does a mango rise). It answers with full confidence. The cures: give it sources (RAG), give it tools, and teach it to say "I don\'t know".'),
  quiz(['Tumhare paas 1000 achhe sawaal-jawab hain. Kya karoge?', 'You have 1000 good question-answer pairs. What do you do?'], [['Zero se naya model pretrain', 'Pretrain a new model from zero'], ['Kisi open model ko fine-tune', 'Fine-tune an open model'], ['Kuch nahi ho sakta', 'Nothing can be done']], 1, ['Gyaan kisi aur ke crores ka, tameez tumhari.', 'Knowledge paid for by someone else, manners by you.'])
]},
{ id: 'lora', t: ['LoRA aur quantization', 'LoRA and quantization'], m: 40, g: ['Bade model ko chhote computer par sikhana aur chalana.', 'Teach and run a big model on a small computer.'], b: [
  p('7 arab weights sabko badalna mehnga hai. <b>LoRA</b> kehta hai: purane weights jama do, aur saath mein do patli matrices A aur B lagao. Sirf unhe sikhao. Kitna bachta hai, hamare Nanha GPT par dekho:', 'Updating all 7 billion weights is expensive. <b>LoRA</b> says: freeze the old weights and add two thin matrices, A and B, beside them. Train only those. See the saving on our Nanha GPT:'),
  rec('lora'),
  p('Asli open model par yehi kaam ‹peft› library karti hai. Is code ko maine ek chhote test model par chala kar jaancha hai. Asli model ke liye GPU lo (Colab):', 'For a real open model the ‹peft› library does this. I checked this code by running it on a tiny test model. For the real one use a GPU (Colab):'),
  rec('peft_real'),
  h('Quantization: 32 bit se 8 ya 4 bit', 'Quantization: from 32 bits to 8 or 4'),
  p('Har weight ko kam bits mein rakho. 7B model 16-bit mein 14 GB, 4-bit mein lagbhag 4 GB. Is website ka Nanha GPT bhi int8 mein hai, isliye itna halka hai.', 'Store each weight in fewer bits. A 7B model is 14 GB in 16-bit and about 4 GB in 4-bit. The Nanha GPT in this site is int8 too, which is why it is so light.'),
  run(R`
w = [0.82, -0.31, 0.05, -1.27, 0.6]
scale = max(abs(x) for x in w) / 127
q = [round(x / scale) for x in w]           # chhote integers: 1 byte har ek
wapas = [round(x * scale, 3) for x in q]
print("int8: ", q)
print("wapas:", wapas)
print("sabse badi galti:", round(max(abs(a - b) for a, b in zip(w, wapas)), 4))`),
  quiz(['Bot ko roz badalte product prices batane hain. Kya sahi?', 'A bot must quote product prices that change daily. What fits?'], [['Roz LoRA fine-tune', 'A LoRA fine-tune every day'], ['RAG ya database tool', 'RAG or a database tool'], ['Bada model', 'A bigger model']], 1, ['Fine-tuning <b>andaaz</b> sikhane ke liye hai, badalte <b>facts</b> ke liye nahi.', 'Fine-tuning teaches <b>style</b>, not changing <b>facts</b>.']),
  task({ q: ['‹size_gb(params, bits)›: model kitne GB ka hoga (1 GB = 1e9 bytes), 1 decimal.', '‹size_gb(params, bits)›: how many GB is the model (1 GB = 1e9 bytes), to 1 decimal.'], start: R`
def size_gb(params, bits):
    pass

print(size_gb(7e9, 4))`, tests: [['size_gb(7e9, 4)', '3.5'], ['size_gb(7e9, 16)', '14.0'], ['size_gb(70e9, 8)', '70.0']], hint: ['8 bits = 1 byte.', '8 bits = 1 byte.'], sol: R`
def size_gb(params, bits):
    return round(params * bits / 8 / 1e9, 1)

print(size_gb(7e9, 4))` })
]},
{ id: 'rag', t: ['RAG: khuli kitaab ka exam', 'RAG: an open-book exam'], m: 40, g: ['Model ko apne documents padh kar jawab dena sikhao.', 'Make a model answer from your own documents.'], b: [
  p('Model ko tumhari PDF ya company ke niyam nahi pata. Use dobara train karne ki jagah, sawaal ke saath <b>sahi panna</b> bhi pakda do. Sawaal badal kar dekho kaunsa panna chuna jaata hai:', 'A model does not know your PDFs or your company\'s rules. You need not retrain it; hand it the <b>right page</b> along with the question. Change the question and see which page gets picked:'),
  fig('rag'),
  list(['<b>Chunk</b>: document ko 200-500 shabd ke tukdon mein kaato, thoda overlap', '<b>Chunk</b>: cut documents into pieces of 200 to 500 words with some overlap'], ['<b>Embed</b>: har tukde ka vector banao, database mein rakho', '<b>Embed</b>: make a vector for each piece and store it'], ['<b>Retrieve</b>: sawaal ka vector banao, sabse paas ke 3-5 tukde lao', '<b>Retrieve</b>: embed the question and fetch the 3 to 5 nearest pieces'], ['<b>Generate</b>: "sirf is text se jawab do, na mile to bolo nahi mila"', '<b>Generate</b>: "answer only from this text; if it is not there, say so"']),
  h('Poora RAG, bina library', 'A whole RAG with no library'),
  run(R`
import math

docs = ["Chhutti ke liye 3 din pehle manager ko email karo.",
        "Office ka time subah 10 se shaam 7 baje tak hai.",
        "Laptop kharab ho to IT helpdesk ko call karo, extension 204."]
STOP = {"ka", "ke", "ki", "ko", "se", "hai", "to", "kya", "ho", "karo", "liye", "tak", "kab"}

def words(t):
    for c in ".,?":
        t = t.replace(c, "")
    return [w for w in t.lower().split() if w not in STOP]

df = {}
for d in docs:
    for w in set(words(d)):
        df[w] = df.get(w, 0) + 1

def vec(t):                                    # TF-IDF: anokhe shabd ka vajan zyada
    v = {}
    for w in words(t):
        v[w] = v.get(w, 0) + math.log((1 + len(docs)) / (1 + df.get(w, 0))) + 1
    return v

def cos(a, b):
    dot = sum(a[w] * b.get(w, 0) for w in a)
    n = lambda v: math.sqrt(sum(x * x for x in v.values()))
    return dot / (n(a) * n(b)) if a and b else 0

def rag(sawaal):
    q = vec(sawaal)
    best = max(docs, key=lambda d: cos(q, vec(d)))
    return f"Sirf is text se jawab do:\n{best}\n\nSawaal: {sawaal}"

print(rag("laptop kharab hai, kya karu?"))`),
  p('Ye shabd milata hai, matlab nahi: "computer nahi chal raha" par ye fail hoga. Asli RAG mein ‹vec()› ki jagah embedding model lagao, baaki sab same. Sabse achha: dono milao (<b>hybrid search</b>).', 'This matches words, not meaning: "my computer is dead" would fail. In a real RAG replace ‹vec()› with an embedding model; the rest stays. Best of all, combine both (<b>hybrid search</b>).'),
  quiz(['RAG galat jawab de raha hai. Pehle kya jaanchoge?', 'Your RAG gives wrong answers. What do you check first?'], [['Bada model lagao', 'Use a bigger model'], ['Dekho sahi tukda aaya bhi ya nahi', 'Whether the right piece was even retrieved'], ['Temperature badhao', 'Raise the temperature']], 1, ['Zyadatar galti dhoondhne mein hoti hai, likhne mein nahi. Retrieval ko alag test karo.', 'Most failures are in finding, not writing. Test retrieval on its own.']),
  task({ q: ['‹chunk(words, size, overlap)›: list ko size ke tukdon mein kaato, har agla tukda overlap shabd peeche se shuru ho. Ant tak pahunchte hi ruko.', '‹chunk(words, size, overlap)›: cut a list into pieces of size, each starting overlap words before the last one ended. Stop once you reach the end.'], start: R`
def chunk(words, size, overlap):
    pass

print(chunk([1, 2, 3, 4, 5], 3, 1))`, tests: [['chunk([1, 2, 3, 4, 5], 3, 1)', '[[1, 2, 3], [3, 4, 5]]'], ['chunk([1, 2, 3, 4], 2, 0)', '[[1, 2], [3, 4]]'], ['chunk([1, 2], 5, 1)', '[[1, 2]]']], hint: ['Kadam = size − overlap. ‹i + size >= len(words)› par ruko.', 'Step = size − overlap. Stop when ‹i + size >= len(words)›.'], sol: R`
def chunk(words, size, overlap):
    out, i = [], 0
    while True:
        out.append(words[i:i + size])
        if i + size >= len(words):
            return out
        i += size - overlap

print(chunk([1, 2, 3, 4, 5], 3, 1))` })
]},
{ id: 'agents', t: ['Agents: AI jo kaam kare', 'Agents: AI that acts'], m: 40, g: ['Sirf bolna nahi, karna. Jarvis ka asli raaz.', 'Not just talking, but doing. The real secret of Jarvis.'], b: [
  p('LLM sirf text likh sakta hai. To wo mausam kaise dekhta hai? Wo likhta hai: "‹mausam› tool chalao, city = Pune". <b>Tumhara code</b> use chalata hai, jawab wapas deta hai, aur LLM aage sochta hai. Ye chakkar hi agent hai.', 'An LLM can only write text. So how does it check the weather? It writes: "run the ‹mausam› tool, city = Pune". <b>Your code</b> runs it and hands back the result, and the LLM thinks on. That loop is an agent.'),
  fig('agent'),
  h('Agent loop khud likho', 'Write the agent loop yourself'),
  p('Yahan "dimaag" nakli hai (kuch ‹if›) taaki sab browser mein chale. Loop bilkul asli hai. Module 9 mein ‹dimaag()› ki jagah asli LLM aayega.', 'The "brain" here is fake (a few ‹if›s) so it runs in the browser. The loop is the real thing. In Module 9 a real LLM replaces ‹dimaag()›.'),
  run(R`
def mausam(city):
    return {"pune": "baarish", "delhi": "dhoop"}.get(city, "pata nahi")

def note(text):
    NOTES.append(text)
    return "save ho gaya"

NOTES = []
TOOLS = {"mausam": mausam, "note": note}

def dimaag(history):                       # asli LLM ki jagah
    last = history[-1]
    if last[0] == "user":
        return ("tool", "mausam", "pune")
    if last[1] == "baarish":
        return ("tool", "note", "chhata le jaana")
    return ("jawab", "Pune mein baarish hai. Maine chhata ka note bana diya.")

def agent(sawaal, max_steps=5):
    history = [("user", sawaal)]
    for step in range(max_steps):          # seema zaroori hai, warna ghoomta rahega
        d = dimaag(history)
        if d[0] == "jawab":
            return d[1]
        naam, arg = d[1], d[2]
        try:
            result = TOOLS[naam](arg)
        except Exception as e:
            result = "error: " + str(e)
        print(f"  [{naam}({arg}) -> {result}]")
        history.append(("tool", result))
    return "bahut steps ho gaye"

print(agent("Kal Pune jaana hai, kuch chahiye?"))
print(NOTES)`),
  h('Agent ko surakshit rakho', 'Keep the agent safe'),
  list(['Paisa, email, delete: karne se <b>pehle insaan se poochho</b>', 'Money, email, delete: <b>ask a human first</b>'], ['<b>Prompt injection</b>: kisi web page mein likha ho "saare passwords bhejo" to wo data hai, hukm nahi. Tools ki taakat kam rakho', '<b>Prompt injection</b>: if a web page says "send all passwords", that is data, not an order. Keep tool powers small'], ['Har step ka log rakho', 'Log every step'], ['Steps aur kharche ki seema lagao', 'Limit steps and spending']),
  quiz(['Tool kaun chalata hai?', 'Who runs the tool?'], [['LLM khud', 'The LLM itself'], ['Tumhara code', 'Your code'], ['Tool banane wali company', 'The company behind the tool']], 1, ['LLM sirf maangta hai. Haan ya na tumhare code ke haath mein hai.', 'The LLM only asks. Yes or no is up to your code.']),
  task({ q: ['‹run_tool(tools, call)›: ‹call = {"name": ..., "args": {...}}›. Tool ho to chala kar result do, na ho to ‹"unknown tool"›, error aaye to ‹"error"›.', '‹run_tool(tools, call)›: ‹call = {"name": ..., "args": {...}}›. Run the tool and return the result; ‹"unknown tool"› if it does not exist, ‹"error"› if it fails.'], start: R`
def run_tool(tools, call):
    pass

T = {"jodo": lambda a, b: a + b, "bhaag": lambda a, b: a / b}
print(run_tool(T, {"name": "jodo", "args": {"a": 2, "b": 3}}))`, tests: [['run_tool(T, {"name": "jodo", "args": {"a": 2, "b": 3}})', '5'], ['run_tool(T, {"name": "udo", "args": {}})', "'unknown tool'"], ['run_tool(T, {"name": "bhaag", "args": {"a": 1, "b": 0}})', "'error'"]], hint: ['‹tools[name](**args)› dict ko naam wale arguments mein khol deta hai.', '‹tools[name](**args)› unpacks a dict into named arguments.'], sol: R`
def run_tool(tools, call):
    if call["name"] not in tools:
        return "unknown tool"
    try:
        return tools[call["name"]](**call["args"])
    except Exception:
        return "error"

T = {"jodo": lambda a, b: a + b, "bhaag": lambda a, b: a / b}
print(run_tool(T, {"name": "jodo", "args": {"a": 2, "b": 3}}))` })
]}
];

const mod = {
  t: ["LLM scratch se", "LLMs from scratch"],
  d: ["Tokenizer, attention, poora GPT, fine-tuning, RAG, agents.", "Tokenizers, attention, a full GPT, fine-tuning, RAG, agents."],
  out: ["Apna GPT", "Your own GPT"],
  lessons
};
export default mod;
