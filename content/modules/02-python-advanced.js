// Module 2: Advanced Python
import { R, p, h, tip, list, run, rec, todo, quiz, task } from '../blocks';

const lessons = [
{ id: 'oop', t: ['Classes aur objects', 'Classes and objects'], m: 35, g: ['Data aur uske kaam ko ek saath baandhna. PyTorch ka har model ek class hai.', 'Bundle data with what it can do. Every PyTorch model is a class.'], b: [
  p('Class ek saancha hai, object usse bani cheez. ‹Student› saancha hai; Riya aur Aman do objects. ‹__init__› object bante hi chalta hai, aur ‹self› matlab "ye wala object".', 'A class is a mould, an object is what comes out of it. ‹Student› is the mould; Riya and Aman are two objects. ‹__init__› runs as the object is made, and ‹self› means "this particular object".'),
  run(R`
class Student:
    def __init__(self, naam):
        self.naam = naam
        self.marks = []

    def add(self, m):
        self.marks.append(m)

    def average(self):
        return sum(self.marks) / len(self.marks)

a = Student("Riya")
b = Student("Aman")
a.add(90)
a.add(80)
b.add(70)
print(a.naam, a.average())
print(b.naam, b.average())`),
  h('Inheritance: purane se naya', 'Inheritance: new from old'),
  p('Bachcha class parent ka sab kuch leti hai aur apna jodti ya badalti hai. PyTorch mein tum likhoge ‹class GPT(nn.Module)›: training ki saari mashinari parent se muft milti hai.', 'A child class gets everything from its parent and adds or changes things. In PyTorch you will write ‹class GPT(nn.Module)›: all the training machinery comes free from the parent.'),
  run(R`
class Tool:
    def __init__(self, naam):
        self.naam = naam
    def chalao(self, x):
        return "kuch nahi"

class Calculator(Tool):
    def __init__(self):
        super().__init__("calculator")
    def chalao(self, x):
        return x * 2

class Ulta(Tool):
    def __init__(self):
        super().__init__("ulta")
    def chalao(self, x):
        return str(x)[::-1]

for t in [Calculator(), Ulta()]:      # ek hi tareeka, alag kaam
    print(t.naam, "->", t.chalao(21))`),
  h('Magic methods', 'Magic methods'),
  p('‹a + b› asal mein ‹a.__add__(b)› hai. Isi se tum apne objects par ‹+› aur ‹*› chala sakte ho. Module 7 mein isi trick se apna mini PyTorch banaoge.', '‹a + b› is really ‹a.__add__(b)›. That lets you use ‹+› and ‹*› on your own objects. In Module 7 you will build a mini PyTorch with this trick.'),
  run(R`
class Vec:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __add__(self, o):
        return Vec(self.x + o.x, self.y + o.y)
    def __repr__(self):
        return f"Vec({self.x}, {self.y})"

print(Vec(1, 2) + Vec(10, 20))`),
  quiz(['‹self› kya hai?', 'What is ‹self›?'], [['Class ka naam', 'The name of the class'], ['Wo object jis par method chala', 'The object the method was called on'], ['Python ka keyword jo import karta hai', 'A keyword that imports things']], 1, ['‹a.add(90)› mein self = a.', 'In ‹a.add(90)›, self is a.']),
  task({ q: ['‹Memory(n)› class banao jo sirf aakhri n messages yaad rakhe. ‹add(msg)› jode, ‹all()› list de. Chat app ki memory bilkul aise hi chalti hai.', 'Build a ‹Memory(n)› class that remembers only the last n messages. ‹add(msg)› adds one, ‹all()› returns the list. A chat app remembers in just this way.'],
    start: R`
class Memory:
    def __init__(self, n):
        pass

    def add(self, msg):
        pass

    def all(self):
        pass

def test(n, msgs):
    m = Memory(n)
    for x in msgs:
        m.add(x)
    return m.all()

print(test(2, ["a", "b", "c"]))`, tests: [['test(2, ["a", "b", "c"])', "['b', 'c']"], ['test(5, ["a"])', "['a']"], ['test(1, ["x", "y"])', "['y']"]],
    hint: ['Append karo, phir ‹self.msgs = self.msgs[-self.n:]›.', 'Append, then ‹self.msgs = self.msgs[-self.n:]›.'], sol: R`
class Memory:
    def __init__(self, n):
        self.n = n
        self.msgs = []

    def add(self, msg):
        self.msgs.append(msg)
        self.msgs = self.msgs[-self.n:]

    def all(self):
        return self.msgs

def test(n, msgs):
    m = Memory(n)
    for x in msgs:
        m.add(x)
    return m.all()

print(test(2, ["a", "b", "c"]))` })
]},
{ id: 'files', t: ['Files, JSON aur modules', 'Files, JSON and modules'], m: 25, g: ['Program band ho jaaye tab bhi data bache, aur code alag files mein bante.', 'Keep data after the program closes, and split code into files.'], b: [
  p('Variables program ke saath mar jaate hain. Bachana hai to file mein likho. <b>JSON</b> sabse aam format hai: dict aur list ko text bana deta hai, aur har language ise padh leti hai. ChatGPT jaise har API ka jawab bhi JSON mein aata hai.', 'Variables die with the program. To keep them, write a file. <b>JSON</b> is the most common format: it turns dicts and lists into text that every language can read. Replies from AI APIs arrive as JSON too.'),
  rec('files_json'),
  p('Browser mein asli file nahi ban sakti, isliye ye code apne computer par chalao. Upar jo output dikh raha hai wo asli run ka hai. Bina file ke bhi JSON aur dict ke beech aana-jaana aise hota hai:', 'A browser cannot create real files, so run that one on your own computer. The output shown is from a real run. You can also go between JSON text and a dict without any file:'),
  rec('json_try'),
  h('Apna module', 'Your own module'),
  p('‹tools.py› mein function likho, to doosri file mein ‹from tools import hisaab› se use karo. Bahar ki library ‹pip install› se aati hai, aur har project ka alag <b>virtual environment</b> rakho taaki versions na takraayein.', 'Write a function in ‹tools.py› and another file can use it with ‹from tools import hisaab›. Outside libraries come from ‹pip install›. Give every project its own <b>virtual environment</b> so versions do not clash.'),
  todo(['python.org se Python aur code.visualstudio.com se VS Code install karo', 'Install Python from python.org and VS Code from code.visualstudio.com'], ['Terminal mein ‹python -m venv .venv› chala kar environment banao', 'Make an environment with ‹python -m venv .venv› in the terminal'], ['Upar wala code ‹notes.py› mein save karke ‹python notes.py› chalao', 'Save the code above as ‹notes.py› and run ‹python notes.py›']),
  quiz(['JSON mein Python ka ‹None› kya ban jaata hai?', 'What does ‹None› from Python become in JSON?'], ['None', '0', 'null', '""'], 2, ['JSON mein ‹null›, ‹true›, ‹false› chhote akshar mein hote hain.', 'JSON writes ‹null›, ‹true› and ‹false› in lowercase.'])
]},
{ id: 'generators', t: ['Decorators aur generators', 'Decorators and generators'], m: 30, g: ['Function ko lapetna, aur data ek-ek karke dena. ChatGPT ki tarah type hota jawab isi se aata hai.', 'Wrap functions, and hand out data piece by piece. Streaming answers work this way.'], b: [
  p('<b>Generator</b> ‹return› ki jagah ‹yield› use karta hai: ek value deta hai, ruk jaata hai, aur agli baar wahin se chalta hai. Poora data memory mein nahi rakhna padta. AI ka jawab jo shabd-shabd aata hai, wo server par ek generator hi hai.', 'A <b>generator</b> uses ‹yield› where a function uses ‹return›: it gives one value, pauses, and carries on from there next time. Nothing needs to sit in memory all at once. When an AI answer appears word by word, there is a generator on the server.'),
  run(R`
def stream(text):
    for word in text.split():
        yield word            # ek do, ruko

g = stream("namaste main nanha gpt hoon")
print(next(g))
print(next(g))
for w in g:                   # jahan ruka tha wahin se
    print("...", w)`),
  h('Decorator: function par topi', 'Decorator: a hat for a function'),
  p('Decorator ek function leta hai aur uska behtar version deta hai. ‹@app.post("/chat")› bhi decorator hai. Yahan ‹@yaad› purane jawab yaad rakhta hai, isliye doosri baar hisaab nahi hota. Ise <b>caching</b> kehte hain.', 'A decorator takes a function and returns a better version of it. ‹@app.post("/chat")› is one too. Here ‹@yaad› remembers old answers so the work is not repeated. That is <b>caching</b>.'),
  run(R`
def yaad(f):
    memory = {}
    def naya(n):
        if n not in memory:
            memory[n] = f(n)
        return memory[n]
    return naya

@yaad
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(60))      # @yaad hatao to ye kabhi khatam nahi hoga`),
  quiz(['Badi 50 GB file padhni hai. Kya behtar hai?', 'You must read a 50 GB file. What is better?'], [['Poori list mein bhar lo', 'Load it all into a list'], ['Generator se line-by-line', 'A generator, line by line']], 1, ['List poori RAM maangegi. Generator ek baar mein ek hi line rakhta hai.', 'A list would need all that RAM. A generator holds one line at a time.']),
  task({ q: ['Generator ‹chunks(nums, n)› banao jo list ko n-n ke tukdon mein de. ML mein inhe <b>batches</b> kehte hain.', 'Write a generator ‹chunks(nums, n)› that yields the list in pieces of n. In ML these are called <b>batches</b>.'], start: R`
def chunks(nums, n):
    yield []

print(list(chunks([1, 2, 3, 4, 5], 2)))`, tests: [['list(chunks([1,2,3,4,5], 2))', '[[1, 2], [3, 4], [5]]'], ['list(chunks([], 3))', '[]'], ['list(chunks([7,8], 5))', '[[7, 8]]']],
    hint: ['‹range(0, len(nums), n)› par ghoomo aur ‹nums[i:i+n]› yield karo.', 'Loop over ‹range(0, len(nums), n)› and yield ‹nums[i:i+n]›.'], sol: R`
def chunks(nums, n):
    for i in range(0, len(nums), n):
        yield nums[i:i + n]

print(list(chunks([1, 2, 3, 4, 5], 2)))` })
]},
{ id: 'async', t: ['Async, testing aur Git', 'Async, testing and Git'], m: 35, g: ['Asli projects ki teen aadatein: wait mein waqt na gawao, code ko test karo, har badlaav save rakho.', 'Three habits of real projects: do not waste waiting time, test your code, save every change.'], b: [
  p('Chai ubalne tak tum khade nahi rehte, doosra kaam karte ho. ‹await› yehi kehta hai: "ye aane tak doosre kaam karo." Hazaar users wale AI server mein ye zaroori hai, kyunki zyadatar waqt model ke jawab ka intezaar hota hai.', 'You do not stand still while tea boils; you do something else. ‹await› says just that: "work on other things until this arrives." An AI server with a thousand users needs it, because most of the time is spent waiting for the model.'),
  rec('async1'),
  h('Testing: code jo code ko jaanche', 'Testing: code that checks code'),
  p('Test ek chhota function hai jo kehta hai "is input par ye jawab aana hi chahiye". Kal kuch badla aur toota, to test turant bata dega. Hamesha <b>kinaron</b> ko test karo: 0, khaali list, sabse bada, galat input.', 'A test is a small function that says "this input must give this answer". If tomorrow\'s change breaks something, the test tells you at once. Always test the <b>edges</b>: 0, an empty list, the largest value, bad input.'),
  rec('test1'),
  h('Git: time machine', 'Git: a time machine'),
  p('Har kaam karne wale version ko ‹commit› karo. Kuch bigda to wapas ja sakte ho. GitHub par daaloge to wahi tumhara portfolio banega.', 'Make a ‹commit› for every version that works. If something breaks you can go back. Put it on GitHub and it becomes your portfolio.'),
  rec('git'),
  tip('API key ya password kabhi commit mat karo. Unhe ‹.env› file mein rakho aur ‹.gitignore› mein ‹.env› likho.', 'Never commit an API key or password. Keep them in a ‹.env› file and list ‹.env› in ‹.gitignore›.'),
  quiz(['3 API calls, har ek 2 second. ‹asyncio.gather› se lagbhag kitna time?', '3 API calls of 2 seconds each. Roughly how long with ‹asyncio.gather›?'], [['2 second', '2 seconds'], ['6 second', '6 seconds'], ['0 second', '0 seconds']], 0, ['Teeno ek saath wait karte hain, isliye sabse lambe jitna.', 'All three wait together, so it takes as long as the slowest.'])
]}
];

const mod = {
  t: ["Python advanced", "Advanced Python"],
  d: ["Classes, files, generators, async, testing, Git.", "Classes, files, generators, async, testing, Git."],
  out: ["Asli project jaisa code", "Code fit for real projects"],
  lessons
};
export default mod;
