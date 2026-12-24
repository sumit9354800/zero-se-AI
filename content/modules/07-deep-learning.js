// Module 7: Deep learning
import { R, p, h, tip, list, run, rec, fig, todo, quiz, task } from '../blocks';

const lessons = [
{ id: 'neuron', t: ['Neuron se network', 'From a neuron to a network'], m: 30, g: ['Ek neuron kya karta hai, aur kai jud kar kya kar lete hain.', 'What one neuron does, and what many can do together.'], b: [
  p('Neuron teen kaam karta hai: har input ko uske <b>weight</b> se guna, sab jodo aur <b>bias</b> milao, phir <b>activation</b> se guzaaro. Sliders hilao aur rang wala map dekho: neuron poore maidaan ko ek seedhi line se do hisson mein baant raha hai.', 'A neuron does three things: multiply each input by its <b>weight</b>, add them up with a <b>bias</b>, then pass the result through an <b>activation</b>. Move the sliders and watch the coloured map: the neuron cuts the field in two with one straight line.'),
  fig('neuron'),
  h('Activation kyun?', 'Why an activation?'),
  p('Activation na ho to 100 layers bhi mil kar ek hi seedhi line banti hain (line ki line bhi line). <b>ReLU</b> ‹max(0, z)›: minus ko 0 karo. Bas itna mod kaafi hai kisi bhi aakaar ko chhote tukdon se banane ke liye.', 'Without an activation even 100 layers collapse into one straight line (a line of a line is a line). <b>ReLU</b> is ‹max(0, z)›: turn negatives into 0. That one bend is enough to build any shape from small pieces.'),
  h('XOR: ek neuron nahi kar sakta, teen kar lete hain', 'XOR: one neuron cannot, three can'),
  run(R`
def step(z):
    return 1 if z > 0 else 0

def xor(a, b):
    kam_se_kam_ek = step(a + b - 0.5)       # neuron 1: OR
    dono = step(a + b - 1.5)                # neuron 2: AND
    return step(kam_se_kam_ek - dono - 0.5) # neuron 3: ek hai par dono nahi

for a in [0, 1]:
    for b in [0, 1]:
        print(a, b, "->", xor(a, b))`),
  p('Beech ki layer (<b>hidden layer</b>) ne naye sawaal banaye jo input mein the hi nahi. Yahan weights humne haath se rakhe. Agle lesson mein network inhe khud dhoondhega.', 'The middle (<b>hidden</b>) layer invented new questions that were not in the input. Here we set the weights by hand. In the next lesson the network finds them itself.'),
  quiz(['2 input, 8 hidden, 1 output. Kitne parameters?', '2 inputs, 8 hidden, 1 output. How many parameters?'], ['16', '24', '33', '11'], 2, ['(2×8 + 8 bias) + (8×1 + 1 bias) = 24 + 9 = 33.', '(2×8 + 8 biases) + (8×1 + 1 bias) = 24 + 9 = 33.']),
  task({ q: ['‹neuron(xs, ws, b)›: weighted jod + bias, phir ReLU.', '‹neuron(xs, ws, b)›: weighted sum + bias, then ReLU.'], start: R`
def neuron(xs, ws, b):
    pass

print(neuron([1, 2], [3, 4], -5))`, tests: [['neuron([1, 2], [3, 4], -5)', '6'], ['neuron([1, 1], [-1, -1], 0)', '0'], ['neuron([], [], 7)', '7']], hint: ['‹max(0, z)›', '‹max(0, z)›'], sol: R`
def neuron(xs, ws, b):
    return max(0, sum(x * w for x, w in zip(xs, ws)) + b)

print(neuron([1, 2], [3, 4], -5))` })
]},
{ id: 'backprop', t: ['Backprop: apna mini PyTorch', 'Backprop: your own mini PyTorch'], m: 60, g: ['40 line mein wahi engine jo PyTorch ke andar hai. Ye is course ka sabse zaroori lesson hai.', 'The same engine that lives inside PyTorch, in 40 lines. The most important lesson of this course.'], b: [
  p('Network mein hazaaron weights hain. Har ek ki dhalaan alag naapna bahut dheema hai. <b>Backpropagation</b> ek hi baar peeche ki taraf chal kar <b>sabki</b> dhalaan nikaal deta hai. Tareeka: aage jaate waqt har hisaab ka record rakho, phir ulte chalo aur har jagah chain rule lagao.', 'A network has thousands of weights. Measuring each slope separately is far too slow. <b>Backpropagation</b> finds <b>all</b> of them in one backward pass. Going forward, record every calculation; then walk back, applying the chain rule at each one.'),
  run(R`
import math

class Value:
    def __init__(self, data, parents=(), back=None):
        self.data = data
        self.grad = 0.0
        self.parents = parents        # kin se bana
        self.back = back              # grad peeche kaise bhejna hai

    def __add__(self, o):
        o = o if isinstance(o, Value) else Value(o)
        out = Value(self.data + o.data, (self, o))
        def back():
            self.grad += out.grad                 # jod: grad dono ko same
            o.grad += out.grad
        out.back = back
        return out

    def __mul__(self, o):
        o = o if isinstance(o, Value) else Value(o)
        out = Value(self.data * o.data, (self, o))
        def back():
            self.grad += o.data * out.grad        # guna: doosre ki value se
            o.grad += self.data * out.grad
        out.back = back
        return out

    def tanh(self):
        t = math.tanh(self.data)
        out = Value(t, (self,))
        def back():
            self.grad += (1 - t * t) * out.grad
        out.back = back
        return out

    def backward(self):
        order, seen = [], set()
        def visit(v):
            if id(v) not in seen:
                seen.add(id(v))
                for q in v.parents:
                    visit(q)
                order.append(v)
        visit(self)
        self.grad = 1.0
        for v in reversed(order):
            if v.back:
                v.back()

# (2*3 + 4)^2 : dekho grad sahi aata hai ya nahi
a, b, c = Value(2.0), Value(3.0), Value(4.0)
d = a * b + c
L = d * d
L.backward()
print("L =", L.data)
print("dL/da =", a.grad, " dL/db =", b.grad, " dL/dc =", c.grad)`),
  p('Haath se jaancho: d = 10, ‹dL/dd = 2d = 20›, ‹dd/da = b = 3›, to ‹dL/da = 60›. Engine ne bhi yehi diya.', 'Check by hand: d = 10, ‹dL/dd = 2d = 20›, ‹dd/da = b = 3›, so ‹dL/da = 60›. The engine agrees.'),
  tip('‹grad +=› hai, ‹grad =› nahi. Ek value do jagah use ho to dono raaston ka asar judta hai. Isi wajah se PyTorch mein har step par ‹zero_grad()› lagana padta hai.', 'It is ‹grad +=›, not ‹grad =›. If a value is used in two places, both effects add up. This is why PyTorch needs ‹zero_grad()› at every step.'),
  h('Ab isse XOR sikhao', 'Now teach it XOR'),
  p('Neeche wahi class chhoti karke likhi hai, aur upar 9 weights wala network. Kisi ne XOR ka rule nahi bataya. (Chalne mein kuch second lag sakte hain.)', 'Below is the same class written compactly with a network of 9 weights on top. Nobody told it the XOR rule. (It may take a few seconds.)'),
  run(R`
import math, random

class Value:
    def __init__(s, data, ps=()):
        s.data, s.grad, s.ps, s.back = data, 0.0, ps, None
    def __add__(s, o):
        out = Value(s.data + o.data, (s, o))
        def back():
            s.grad += out.grad
            o.grad += out.grad
        out.back = back
        return out
    def __mul__(s, o):
        out = Value(s.data * o.data, (s, o))
        def back():
            s.grad += o.data * out.grad
            o.grad += s.data * out.grad
        out.back = back
        return out
    def tanh(s):
        t = math.tanh(s.data)
        out = Value(t, (s,))
        def back():
            s.grad += (1 - t * t) * out.grad
        out.back = back
        return out
    def backward(s):
        order, seen = [], set()
        def visit(v):
            if id(v) not in seen:
                seen.add(id(v))
                for q in v.ps:
                    visit(q)
                order.append(v)
        visit(s)
        s.grad = 1.0
        for v in reversed(order):
            if v.back:
                v.back()

random.seed(1)
W = [Value(random.uniform(-1, 1)) for _ in range(9)]

def net(a, b):
    a, b = Value(a), Value(b)
    h1 = (W[0] * a + W[1] * b + W[2]).tanh()
    h2 = (W[3] * a + W[4] * b + W[5]).tanh()
    return (W[6] * h1 + W[7] * h2 + W[8]).tanh()

data = [(-1, -1, -1), (-1, 1, 1), (1, -1, 1), (1, 1, -1)]     # XOR, -1 = na, 1 = haan

for step in range(301):
    loss = Value(0.0)
    for a, b, y in data:
        d = net(a, b) + Value(-y)
        loss = loss + d * d
    for w in W:
        w.grad = 0.0              # zero_grad
    loss.backward()               # backward
    for w in W:
        w.data -= 0.1 * w.grad    # step
    if step % 100 == 0:
        print(step, "loss", round(loss.data, 4))

for a, b, y in data:
    print(a, b, "sahi:", y, " network:", round(net(a, b).data, 2))`),
  quiz(['‹loss.backward()› kya karta hai?', 'What does ‹loss.backward()› do?'], [['Weights badal deta hai', 'Changes the weights'], ['Har weight ka gradient nikaalta hai', 'Works out the gradient of every weight'], ['Loss ko 0 kar deta hai', 'Sets the loss to 0']], 1, ['Weights badalna alag kadam hai: ‹opt.step()›.', 'Changing weights is a separate step: ‹opt.step()›.']),
  task({ q: ['Haath se backprop: ‹L = (w*x + b - y)²›. ‹grads(w, x, b, y)› (dL/dw, dL/db) return kare.', 'Backprop by hand: ‹L = (w*x + b - y)²›. ‹grads(w, x, b, y)› returns (dL/dw, dL/db).'], start: R`
def grads(w, x, b, y):
    pass

print(grads(2, 3, 1, 5))`, tests: [['grads(2, 3, 1, 5)', '(12, 4)'], ['grads(1, 1, 0, 1)', '(0, 0)'], ['grads(0, 2, 0, 4)', '(-16, -8)']], hint: ['‹e = w*x + b - y›. ‹dL/de = 2e›, ‹de/dw = x›, ‹de/db = 1›.', '‹e = w*x + b - y›. ‹dL/de = 2e›, ‹de/dw = x›, ‹de/db = 1›.'], sol: R`
def grads(w, x, b, y):
    e = w * x + b - y
    return 2 * e * x, 2 * e

print(grads(2, 3, 1, 5))` })
]},
{ id: 'training', t: ['Training ke gur', 'The craft of training'], m: 30, g: ['Learning rate, batch, optimizer: network ko seekhte hue apni aankhon se dekho.', 'Learning rate, batches, optimisers: watch a network learn with your own eyes.'], b: [
  p('Ye asli neural network hai jo abhi tumhare browser mein train hoga. Data chuno, neurons ghatao-badhao, Train dabao. 2 neurons se gola nahi gherta, 6 se gher leta hai.', 'This is a real neural network that will train in your browser right now. Pick the data, change the number of neurons, press Train. 2 neurons cannot enclose the circle; 6 can.'),
  fig('net'),
  h('Learning rate', 'Learning rate'),
  p('Chhota: ghanton lagenge. Bada: ghaati ke paar kood jaayega. Khud dekho:', 'Too small: it takes forever. Too big: it leaps across the valley. See for yourself:'), fig('descent'),
  h('Baaki gur', 'The rest of the craft'),
  list(['<b>Mini-batch</b>: poore data ki jagah 32-256 examples par gradient. Tez, aur thoda shor madad bhi karta hai.', '<b>Mini-batch</b>: a gradient from 32 to 256 examples, not all the data. Faster, and a little noise even helps.'],
    ['<b>Momentum / Adam</b>: pichhle kadmon ki raftaar yaad rakhta hai aur har weight ko uska apna kadam deta hai. Shuru mein AdamW hi lo.', '<b>Momentum / Adam</b>: remembers past speed and gives each weight its own step size. Start with AdamW.'],
    ['<b>Dropout</b>: training mein kuch neurons band, taaki koi ek par nirbhar na rahe.', '<b>Dropout</b>: switch off some neurons in training so none becomes a crutch.'],
    ['<b>Normalization</b> (LayerNorm): har layer ke numbers kaabu mein.', '<b>Normalisation</b> (LayerNorm): keeps the numbers in every layer under control.'],
    ['<b>Residual</b> ‹x + f(x)›: gradient ke liye seedhi sadak. Iske bina gehre networks train nahi hote.', '<b>Residual</b> ‹x + f(x)›: a straight road for gradients. Deep networks barely train without it.']),
  tip('Atak jao to pehle <b>ek hi batch</b> ko ratwao. Agar model 1 batch par bhi loss 0 ke paas nahi laata, to bug code mein hai, data mein nahi.', 'When stuck, first make it memorise <b>one single batch</b>. If the loss does not go near 0 even there, the bug is in the code, not the data.'),
  quiz(['Loss achanak NaN ho gaya. Pehla shak?', 'The loss suddenly became NaN. First suspect?'], [['Learning rate bahut badi', 'Learning rate too high'], ['Data bahut zyada', 'Too much data'], ['Computer purana', 'An old computer']], 0, ['Weights phat gaye. lr 10 guna kam karke dekho, aur gradient clipping lagao.', 'The weights exploded. Try 10 times less lr, and add gradient clipping.'])
]},
{ id: 'pytorch', t: ['PyTorch aur CNN', 'PyTorch and CNNs'], m: 45, g: ['Tumhara ‹Value› class, par GPU wala. Aur computer ko dekhna sikhana.', 'Your ‹Value› class, but on a GPU. And teaching a computer to see.'], b: [
  p('Pichhle lesson ka har hissa yahan pehchaano: ‹nn.Linear› = weights, ‹loss.backward()› = tumhara backward, ‹opt.step()› = ‹w -= lr * grad›. Ye 4 line ka chakkar GPT tak same rehta hai.', 'Recognise each part from the last lesson: ‹nn.Linear› = weights, ‹loss.backward()› = your backward, ‹opt.step()› = ‹w -= lr * grad›. This 4-line loop stays the same all the way to GPT.'),
  rec('torch1'),
  h('CNN: chhota chashma', 'CNN: a small magnifying glass'),
  p('Photo mein har pixel ko har neuron se jodna fizool hai. <b>Convolution</b> ek 3×3 ka chashma poori photo par sarkaata hai aur ek hi cheez dhoondhta hai, jaise khadi lakeer. Pehli layer kinare, agli aakaar, uske baad chehre.', 'Wiring every pixel to every neuron is wasteful. A <b>convolution</b> slides a 3×3 lens over the picture looking for one thing, such as a vertical edge. First layers find edges, then shapes, then faces.'),
  rec('cnn'),
  p('98.6%: test set ke 360 haath se likhe digits mein se sirf 5 galat.', '98.6%: only 5 wrong out of 360 handwritten digits in the test set.'),
  todo(['Google Colab (colab.research.google.com) kholo: browser mein PyTorch aur free GPU', 'Open Google Colab (colab.research.google.com): PyTorch and a free GPU in the browser'], ['CNN wala code chalao, phir ek Conv layer hata kar dekho accuracy kitni giri', 'Run the CNN code, then remove a Conv layer and see how accuracy falls'], ['GPU par: ‹model.to("cuda")› aur har batch par ‹.to("cuda")›', 'On a GPU: ‹model.to("cuda")› and ‹.to("cuda")› on each batch']),
  quiz(['‹model.eval()› kyun lagate hain?', 'Why call ‹model.eval()›?'], [['Gradient nikaalne ke liye', 'To compute gradients'], ['Test ke waqt dropout band karne ke liye', 'To switch off dropout at test time'], ['Model save karne ke liye', 'To save the model']], 1, ['Dropout sirf seekhte waqt chahiye. Gradient band karne ke liye ‹torch.no_grad()› alag hai.', 'Dropout is only for learning. Turning off gradients is separate: ‹torch.no_grad()›.'])
]}
];

const mod = {
  t: ["Deep learning", "Deep learning"],
  d: ["Neuron, apna backprop engine, training ke gur, PyTorch, CNN.", "Neurons, your own backprop engine, training craft, PyTorch, CNNs."],
  out: ["Apna mini PyTorch", "Your own mini PyTorch"],
  lessons
};
export default mod;
