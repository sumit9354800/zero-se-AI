// Module 4: Maths for AI
import { R, p, h, list, run, fig, quiz, task } from '../blocks';

const lessons = [
{ id: 'vectors', t: ['Vectors aur dot product', 'Vectors and the dot product'], m: 30, g: ['Numbers ki list ko teer ki tarah dekhna. AI mein har matlab ek vector hai.', 'See a list of numbers as an arrow. In AI every meaning is a vector.'], b: [
  p('Vector numbers ki list hai, aur ek teer bhi: kitna right, kitna upar. <b>Dot product</b> do teeron ki "sehmati" naapta hai: ek hi disha mein to bada plus, seedhe kone par 0, ulte to minus. Teer ki nok pakad kar hilao:', 'A vector is a list of numbers, and also an arrow: how far right, how far up. The <b>dot product</b> measures how much two arrows agree: large and positive in the same direction, 0 at a right angle, negative when opposite. Drag the tips:'),
  fig('vec'),
  p('<b>Cosine similarity</b> sirf disha dekhta hai, lambai nahi. Search, recommendation aur RAG isi se "milti-julti" cheezein dhoondhte hain. Attention bhi dot product hi hai.', '<b>Cosine similarity</b> looks only at direction, not length. Search, recommendations and RAG use it to find similar things. Attention is a dot product too.'),
  run(R`
import math

def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

def cosine(a, b):
    return dot(a, b) / (math.sqrt(dot(a, a)) * math.sqrt(dot(b, b)))

#          action  romance  comedy
riya   = [ 5,      1,       4 ]
film_a = [ 4,      0,       5 ]
film_b = [ 0,      5,       1 ]
print("film A:", round(cosine(riya, film_a), 2))
print("film B:", round(cosine(riya, film_b), 2))`),
  quiz(['‹[1, 0]› aur ‹[0, 5]› ka dot product?', 'The dot product of ‹[1, 0]› and ‹[0, 5]›?'], ['5', '1', '0', '6'], 2, ['1×0 + 0×5 = 0. Dono seedhe kone par hain.', '1×0 + 0×5 = 0. They are at a right angle.']),
  task({ q: ['‹closest(q, d)›: dict ‹d› mein se us naam ko do jiska vector ‹q› se sabse zyada cosine similar hai.', '‹closest(q, d)›: return the name in dict ‹d› whose vector has the highest cosine similarity to ‹q›.'], start: R`
import math

def closest(q, d):
    pass

print(closest([1, 0], {"a": [0, 1], "b": [2, 1]}))`, tests: [['closest([1, 0], {"a": [0, 1], "b": [2, 1]})', "'b'"], ['closest([1, 1], {"x": [9, 0], "y": [1, 1.2], "z": [-1, -1]})', "'y'"]],
    hint: ['Best-so-far pattern, bas tulna cosine se.', 'The best-so-far pattern, comparing cosine.'], sol: R`
import math

def closest(q, d):
    def cos(a, b):
        dot = sum(x * y for x, y in zip(a, b))
        return dot / math.sqrt(sum(x * x for x in a)) / math.sqrt(sum(y * y for y in b))
    best = None
    for naam in d:
        if best is None or cos(q, d[naam]) > cos(q, d[best]):
            best = naam
    return best

print(closest([1, 0], {"a": [0, 1], "b": [2, 1]}))` })
]},
{ id: 'matrices', t: ['Matrices', 'Matrices'], m: 30, g: ['Ek saath bahut saare dot products. GPU isi kaam ke liye bana hai.', 'Many dot products at once. GPUs are built for exactly this.'], b: [
  p('Matrix × vector = matrix ki har row ka vector ke saath dot product. Har row ek alag sawaal poochti hai: "tumme ye wali baat kitni hai?" Neural network ki ek layer bas itni hi hai.', 'Matrix × vector = the dot product of each row with the vector. Each row asks a different question: "how much of this do you have?" One neural network layer is just that.'),
  run(R`
def matvec(M, v):
    return [sum(a * b for a, b in zip(row, v)) for row in M]

def matmul(A, B):
    cols = list(zip(*B))                    # B ke columns
    return [[sum(a * b for a, b in zip(r, c)) for c in cols] for r in A]

M = [[1, 2],
     [3, 4],
     [5, 6]]
print(matvec(M, [10, 1]))
print(matmul(M, [[1, 0, 2], [0, 1, 1]]))`),
  h('Shape ka niyam', 'The shape rule'),
  p('‹(3, 2) @ (2, 5)› = ‹(3, 5)›. Beech ke number same hone chahiye, bahar wale jawab ka shape bante hain. Deep learning ke aadhe errors shape ke hote hain, isliye har line ke saath shape likhne ki aadat daalo.', '‹(3, 2) @ (2, 5)› = ‹(3, 5)›. The inner numbers must match; the outer ones give the shape of the answer. Half of all deep learning errors are shape errors, so get used to noting the shape beside each line.'),
  quiz(['‹(32, 10, 48) @ (48, 173)› ka shape?', 'The shape of ‹(32, 10, 48) @ (48, 173)›?'], ['(32, 10, 173)', '(32, 173)', '(48, 48)', 'Error'], 0, ['Aakhri do dimension par matmul, baaki waise hi. GPT ki aakhri layer yehi karti hai: har token ke liye 173 scores.', 'Matmul works on the last two dimensions, the rest stay. This is the last layer of a GPT: 173 scores for each token.']),
  task({ q: ['‹transpose(M)›: rows ko columns bana do.', '‹transpose(M)›: turn rows into columns.'], start: R`
def transpose(M):
    pass

print(transpose([[1, 2, 3], [4, 5, 6]]))`, tests: [['transpose([[1, 2, 3], [4, 5, 6]])', '[[1, 4], [2, 5], [3, 6]]'], ['transpose([[7]])', '[[7]]']], hint: ['Bahar column par loop, andar row par.', 'Loop over columns outside, rows inside.'], sol: R`
def transpose(M):
    return [[row[c] for row in M] for c in range(len(M[0]))]

print(transpose([[1, 2, 3], [4, 5, 6]]))` })
]},
{ id: 'derivatives', t: ['Derivative: dhalaan', 'Derivatives: slope'], m: 30, g: ['Zara sa hilane par kitna badlega? Poori training isi sawaal par chalti hai.', 'If I nudge this, how much does that change? All of training rests on that question.'], b: [
  p('Derivative = kisi jagah par dhalaan. Input ko zara sa badhao aur dekho output kitna badla. Slider hilao: laal line us jagah ki dhalaan hai. Sabse neeche dhalaan 0 hoti hai.', 'A derivative is the slope at a point. Nudge the input a little and see how much the output changes. Move the slider: the line shows the slope there. At the very bottom the slope is 0.'),
  fig('tangent'),
  p('Bina formula ke bhi dhalaan nikal sakti hai: ‹(f(x + h) - f(x - h)) / 2h›, jahan h bahut chhota ho.', 'You can find a slope with no formula at all: ‹(f(x + h) - f(x - h)) / 2h› with a tiny h.'),
  run(R`
def slope(f, x, h=0.0001):
    return (f(x + h) - f(x - h)) / (2 * h)

for x in [-2, 0, 3]:
    print(x, round(slope(lambda t: t ** 2, x), 3), "formula:", 2 * x)
print(round(slope(lambda t: t ** 3, 2), 3), "formula:", 3 * 2 ** 2)`),
  h('Kaam ke formulas', 'Formulas worth knowing'),
  list(['‹x²› ki dhalaan ‹2x›; aam niyam: ‹xⁿ› ki ‹n·xⁿ⁻¹›', 'The slope of ‹x²› is ‹2x›; in general ‹xⁿ› gives ‹n·xⁿ⁻¹›'], ['‹eˣ› ki dhalaan khud ‹eˣ›', 'The slope of ‹eˣ› is ‹eˣ› itself'], ['‹log x› ki dhalaan ‹1/x›', 'The slope of ‹log x› is ‹1/x›'], ['Jod ki dhalaan = dhalaanon ka jod', 'The slope of a sum is the sum of the slopes']),
  p('<b>Partial derivative</b>: kai inputs hon to ek ko hilao, baaki rok kar rakho. Saare partial derivatives ki list ko <b>gradient</b> kehte hain. Wo sabse tez chadhaai ki disha hai, isliye hum uske ulte chalte hain.', '<b>Partial derivative</b>: with several inputs, nudge one and hold the rest. The list of all partial derivatives is the <b>gradient</b>. It points uphill the fastest, so we walk the opposite way.'),
  quiz(['Kisi weight ka gradient +5 hai. Loss ghataane ke liye?', 'A weight has gradient +5. To reduce the loss?'], [['Weight badhao', 'Increase the weight'], ['Weight ghatao', 'Decrease the weight'], ['Kuch mat karo', 'Do nothing']], 1, ['Plus gradient: weight badhega to loss badhega. Isliye ulta jao.', 'A positive gradient means more weight, more loss. So go the other way.']),
  task({ q: ['‹minimum(f, x)›: gradient descent se f ka sabse nichla x dhoondho, 2 decimal tak. Slope khud nikaalo, ‹lr = 0.1›, 200 kadam.', '‹minimum(f, x)›: use gradient descent to find the lowest x of f, to 2 decimals. Compute the slope yourself, ‹lr = 0.1›, 200 steps.'], start: R`
def minimum(f, x):
    pass

print(minimum(lambda t: (t - 3) ** 2, 0))`, tests: [['minimum(lambda t: (t - 3) ** 2, 0)', '3.0'], ['minimum(lambda t: t * t + 4 * t, 5)', '-2.0']], hint: ['Har kadam: ‹x = x - 0.1 * slope›.', 'Each step: ‹x = x - 0.1 * slope›.'], sol: R`
def minimum(f, x):
    h = 0.0001
    for _ in range(200):
        g = (f(x + h) - f(x - h)) / (2 * h)
        x = x - 0.1 * g
    return round(x, 2)

print(minimum(lambda t: (t - 3) ** 2, 0))` })
]},
{ id: 'chain-rule', t: ['Chain rule', 'The chain rule'], m: 30, g: ['Ek ke baad ek lage gears. Isi ek niyam se neural network seekhta hai.', 'Gears driving gears. This single rule is how neural networks learn.'], b: [
  p('Pehla gear 1 ghoome to doosra 3 ghoomta hai, doosra 1 ghoome to teesra 2. To pehla 1 ghoome to teesra 3 × 2 = 6. <b>Chain rule: raaste ki saari dhalaanon ko guna karo.</b>', 'If gear one turns once, gear two turns 3 times; if gear two turns once, gear three turns twice. So one turn of the first gives 3 × 2 = 6 of the third. <b>Chain rule: multiply all the slopes along the path.</b>'),
  run(R`
# x -> u = 3x + 1 -> y = u**2
x = 2
u = 3 * x + 1            # 7
y = u ** 2               # 49

dy_du = 2 * u            # 14
du_dx = 3
print("chain rule:", dy_du * du_dx)

f = lambda x: (3 * x + 1) ** 2
print("naap kar:  ", round((f(2.0001) - f(1.9999)) / 0.0002, 3))`),
  h('Ek neuron ka gradient haath se', 'The gradient of one neuron by hand'),
  p('Neuron: ‹p = w·x + b›, loss: ‹(p - y)²›. To ‹dL/dp = 2(p - y)›, ‹dp/dw = x›, ‹dp/db = 1›. Guna karo. Module 1 wala "‹2 × (w·x − y) × x›" yahin se aaya tha.', 'Neuron: ‹p = w·x + b›, loss: ‹(p - y)²›. So ‹dL/dp = 2(p - y)›, ‹dp/dw = x›, ‹dp/db = 1›. Multiply. This is where the "‹2 × (w·x − y) × x›" of Module 1 came from.'),
  run(R`
x, y = 3, 10
w, b = 1.0, 0.0
for step in range(5):
    p = w * x + b
    loss = (p - y) ** 2
    dp = 2 * (p - y)
    w -= 0.02 * dp * x      # dL/dw = dL/dp * dp/dw
    b -= 0.02 * dp * 1      # dL/db = dL/dp * dp/db
    print(step, "loss", round(loss, 3))`),
  quiz(['‹y = (5x)³›, x = 1 par dhalaan?', '‹y = (5x)³›: the slope at x = 1?'], ['75', '375', '15', '125'], 1, ['u = 5: 3u² = 75, guna 5 = 375.', 'u = 5: 3u² = 75, times 5 = 375.']),
  task({ q: ['‹grad(x)›: ‹y = (x² + 1)²› ki dhalaan chain rule se nikaalo (naap kar nahi).', '‹grad(x)›: the slope of ‹y = (x² + 1)²› by the chain rule (not by measuring).'], start: R`
def grad(x):
    pass

print(grad(1))`, tests: [['grad(1)', '8'], ['grad(0)', '0'], ['grad(2)', '40'], ['grad(-1)', '-8']], hint: ['‹u = x² + 1›, ‹dy/du = 2u›, ‹du/dx = 2x›.', '‹u = x² + 1›, ‹dy/du = 2u›, ‹du/dx = 2x›.'], sol: R`
def grad(x):
    u = x * x + 1
    return 2 * u * 2 * x

print(grad(1))` })
]},
{ id: 'probability', t: ['Probability aur statistics', 'Probability and statistics'], m: 35, g: ['Pakka nahi pata to kitna bharosa? LLM ka har jawab probability hai.', 'If you are not sure, how sure are you? Every LLM answer is a probability.'], b: [
  p('Probability 0 se 1 ke beech bharosa hai, aur saari sambhavnaon ka jod 1. <b>Conditional</b>: "ye pata hone ke baad" ki probability. LLM yehi nikaalta hai: P(agla shabd | ab tak ke shabd).', 'Probability is confidence between 0 and 1, and all possibilities add to 1. <b>Conditional</b> probability is "given that I know this". That is what an LLM computes: P(next word | words so far).'),
  h('Bayes: naye saboot se raay badlo', 'Bayes: change your mind with evidence'),
  p('Bimaari 1000 mein 1 ko hai. Test 99% sahi hai. Test positive aaya: kya bimaari 99% pakki? Nahi! 1000 logon mein lagbhag 1 asli bimaar aur 10 galat alarm. To sirf 1/11, yaani 9%.', 'A disease affects 1 in 1000. The test is 99% accurate. You test positive: 99% sure you are ill? No! Among 1000 people there is about 1 truly ill and 10 false alarms. So only 1/11, about 9%.'),
  run(R`
bimaar = 0.001
sahi = 0.99
pos_aur_bimaar = bimaar * sahi
pos_aur_theek = (1 - bimaar) * (1 - sahi)
print(round(pos_aur_bimaar / (pos_aur_bimaar + pos_aur_theek), 3))`),
  h('Mean, median, spread', 'Mean, median, spread'),
  p('<b>Mean</b> ek ameer aadmi se bigad jaata hai, <b>median</b> nahi. <b>Standard deviation</b> batata hai data mean se kitna phaila hai. ML mein data ko (x − mean) / std se barabar scale par laate hain.', 'One rich person ruins the <b>mean</b> but not the <b>median</b>. <b>Standard deviation</b> says how far data spreads from the mean. In ML we bring data to one scale with (x − mean) / std.'),
  run(R`
import math
kamai = [20, 22, 25, 24, 500]
mean = sum(kamai) / len(kamai)
median = sorted(kamai)[len(kamai) // 2]
std = math.sqrt(sum((x - mean) ** 2 for x in kamai) / len(kamai))
print("mean", mean, "median", median, "std", round(std, 1))`),
  quiz(['Coin 5 baar heads aaya. Agli baar heads ka chance?', 'A fair coin gave 5 heads in a row. The chance of heads next?'], [['50% se kam', 'Less than 50%'], ['50%', '50%'], ['50% se zyada', 'More than 50%']], 1, ['Coin ko pichhla yaad nahi rehta. Ulta sochna gambler\'s fallacy hai.', 'A coin has no memory. Thinking otherwise is the gambler\'s fallacy.']),
  task({ q: ['‹normalize(xs)›: har x ko ‹(x − mean) / std› banao, 2 decimal tak.', '‹normalize(xs)›: turn each x into ‹(x − mean) / std›, to 2 decimals.'], start: R`
import math

def normalize(xs):
    pass

print(normalize([1, 2, 3]))`, tests: [['normalize([1, 2, 3])', '[-1.22, 0.0, 1.22]'], ['normalize([10, 20])', '[-1.0, 1.0]']], hint: ['Pehle mean, phir std, phir comprehension.', 'Mean first, then std, then a comprehension.'], sol: R`
import math

def normalize(xs):
    mean = sum(xs) / len(xs)
    std = math.sqrt(sum((x - mean) ** 2 for x in xs) / len(xs))
    return [round((x - mean) / std, 2) for x in xs]

print(normalize([1, 2, 3]))` })
]},
{ id: 'softmax', t: ['Softmax aur cross-entropy', 'Softmax and cross-entropy'], m: 30, g: ['Scores ko probability banana, aur galti ki saza naapna. Har LLM ke aakhir mein yehi do hain.', 'Turn scores into probabilities and measure the penalty for being wrong. Every LLM ends with these two.'], b: [
  p('Model kachche scores deta hai (<b>logits</b>), jaise 2.0, 1.0, −1.0. <b>Softmax</b>: har score par ‹eˣ› lagao (sab plus ho jaate hain), phir jod se divide karo (jod 1 ho jaata hai).', 'A model gives raw scores (<b>logits</b>) such as 2.0, 1.0, −1.0. <b>Softmax</b>: apply ‹eˣ› to each (all become positive), then divide by the total (they add to 1).'),
  run(R`
import math

def softmax(z, temp=1.0):
    m = max(z)                                  # bahut bade number se bachne ka trick
    e = [math.exp((x - m) / temp) for x in z]
    return [x / sum(e) for x in e]

z = [2.0, 1.0, -1.0]
for t in [0.5, 1.0, 2.0]:
    print("temp", t, [round(p, 2) for p in softmax(z, t)])`),
  p('<b>Temperature</b> kam: model pakka aur dohraav wala. Zyada: himmati aur bhatakne wala.', 'Low <b>temperature</b>: certain and repetitive. High: bold and wandering.'),
  h('Cross-entropy: hairani ki saza', 'Cross-entropy: the cost of surprise'),
  p('Sahi jawab ko model ne kitni probability di thi? Loss = ‹−log(p)›. p = 1 to 0 saza. p = 0.01 to badi saza. "Pakke bharose se galat" sabse mehnga hai.', 'How much probability did the model give the right answer? Loss = ‹−log(p)›. p = 1 costs 0. p = 0.01 costs a lot. Being confidently wrong is the most expensive thing.'),
  run(R`
import math
for p in [0.99, 0.5, 0.1, 0.01]:
    print(p, "-> loss", round(-math.log(p), 2))
print("173 shabdon mein andha tukka:", round(-math.log(1 / 173), 2))`),
  p('Aakhri line dekho: 5.15. Is website ke andar jo Nanha GPT hai uski vocabulary 173 shabdon ki hai, aur training ke pehle step par uska loss 5.156 tha. Maths aur asliyat mil gaye.', 'Look at the last line: 5.15. The Nanha GPT inside this site has a vocabulary of 173 words, and its loss on the first training step was 5.156. Maths and reality agree.'),
  quiz(['Sab logits mein 100 jod do. Softmax?', 'Add 100 to every logit. The softmax?'], [['Bahut badal jaayega', 'Changes a lot'], ['Bilkul same rahega', 'Stays exactly the same'], ['Sab 0 ho jaayega', 'Becomes all 0']], 1, ['Sirf fark maayne rakhta hai, isliye max ghatana bhi safe hai.', 'Only differences matter, which is why subtracting the max is safe.']),
  task({ q: ['‹loss(z, sahi)›: logits z aur sahi jawab ke index se cross-entropy nikaalo, 3 decimal.', '‹loss(z, sahi)›: the cross-entropy from logits z and the index of the right answer, to 3 decimals.'], start: R`
import math

def loss(z, sahi):
    pass

print(loss([2.0, 1.0, -1.0], 0))`, tests: [['loss([2.0, 1.0, -1.0], 0)', '0.349'], ['loss([0, 0], 1)', '0.693'], ['loss([1.0, 5.0], 0)', '4.018']], hint: ['Pehle softmax, phir ‹-math.log(p[sahi])›.', 'Softmax first, then ‹-math.log(p[sahi])›.'], sol: R`
import math

def loss(z, sahi):
    e = [math.exp(x) for x in z]
    return round(-math.log(e[sahi] / sum(e)), 3)

print(loss([2.0, 1.0, -1.0], 0))` })
]}
];

const mod = {
  t: ["AI ki maths", "Maths for AI"],
  d: ["Vectors, matrices, derivatives, chain rule, probability, softmax.", "Vectors, matrices, derivatives, chain rule, probability, softmax."],
  out: ["Formula dekh kar darr khatam", "Formulas stop being scary"],
  lessons
};
export default mod;
