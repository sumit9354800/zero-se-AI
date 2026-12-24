// Module 3: Data structures and algorithms
import { R, p, h, tip, list, run, fig, quiz, task } from '../blocks';

const lessons = [
{ id: 'complexity', t: ['Big-O aur binary search', 'Big-O and binary search'], m: 30, g: ['Code chalne se pehle bata do ki bade data par chalega ya nahi.', 'Tell whether code will survive big data before you run it.'], b: [
  p('Big-O ye nahi batata ki kitne second lagenge. Ye batata hai ki <b>data badhne par kaam kitni tezi se badhega</b>. O(n): data 10 guna, kaam 10 guna. O(n²): data 10 guna, kaam 100 guna. Slider hilao:', 'Big-O does not tell you how many seconds. It tells you <b>how fast the work grows as data grows</b>. O(n): 10 times the data, 10 times the work. O(n²): 10 times the data, 100 times the work. Move the slider:'),
  fig('bigo'),
  p('Attention bhi O(n²) hai: har token har token ko dekhta hai. Isliye lambi context mehngi hoti hai.', 'Attention is O(n²) as well: every token looks at every token. That is why long contexts are expensive.'),
  h('Binary search: har baar aadha phenko', 'Binary search: throw half away each time'),
  p('Dictionary mein shabd dhoondhte waqt tum beech se kholte ho. Data sorted ho to 10 lakh mein se dhoondhne mein sirf 20 kadam lagte hain.', 'You open a dictionary in the middle to find a word. If data is sorted, finding one item in a million takes only 20 steps.'),
  run(R`
def dhoondho(nums, target):
    lo, hi, kadam = 0, len(nums) - 1, 0
    while lo <= hi:
        kadam += 1
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid, kadam
        if nums[mid] < target:
            lo = mid + 1        # left aadha bekaar
        else:
            hi = mid - 1        # right aadha bekaar
    return -1, kadam

nums = list(range(0, 100000, 2))
print(dhoondho(nums, 77776))
print(dhoondho(nums, 77777))`),
  quiz(['Do nested loops, dono n tak. Big-O?', 'Two nested loops, both up to n. Big-O?'], ['O(n)', 'O(2n)', 'O(n²)', 'O(log n)'], 2, ['Bahar n baar, har baar andar n: n × n.', 'n times outside, n inside each time: n × n.']),
  task({ q: ['‹sqrt_floor(n)›: n ka poora-number square root, bina ‹**0.5› ke. Binary search lagao. ‹sqrt_floor(17)› = 4.', '‹sqrt_floor(n)›: the whole-number square root of n without ‹**0.5›. Use binary search. ‹sqrt_floor(17)› = 4.'], start: R`
def sqrt_floor(n):
    pass

print(sqrt_floor(17))`, tests: [['sqrt_floor(17)', '4'], ['sqrt_floor(16)', '4'], ['sqrt_floor(0)', '0'], ['sqrt_floor(1)', '1'], ['sqrt_floor(999999)', '999']],
    hint: ['Jawab 0 se n ke beech hai. ‹mid*mid <= n› ho to mid ko yaad rakho aur right jao.', 'The answer is between 0 and n. If ‹mid*mid <= n›, remember mid and go right.'], sol: R`
def sqrt_floor(n):
    lo, hi, ans = 0, n, 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid * mid <= n:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return ans

print(sqrt_floor(17))` })
]},
{ id: 'stack-queue', t: ['Stack aur queue', 'Stacks and queues'], m: 20, g: ['Kaun pehle niklega: aakhri wala ya pehla wala?', 'Who leaves first: the last one in or the first one in?'], b: [
  p('<b>Stack</b> thaaliyon ka dher hai: jo aakhir mein rakhi, wahi pehle uthegi. Undo button aur function calls isi par chalte hain. <b>Queue</b> ticket ki line hai: jo pehle aaya, wo pehle jaayega. AI server par users ki requests queue mein lagti hain.', 'A <b>stack</b> is a pile of plates: the last one placed comes off first. Undo and function calls work this way. A <b>queue</b> is a ticket line: first come, first served. User requests to an AI server wait in a queue.'),
  run(R`
from collections import deque

undo = []                    # stack
undo.append("likha")
undo.append("mitaya")
print("undo:", undo.pop())

line = deque()               # queue
line.append("Riya")
line.append("Aman")
print("agla:", line.popleft())`),
  h('Stack ka classic: brackets', 'The stack classic: brackets'),
  p('Khula bracket mile to stack mein daalo. Band mile to upar wala uska jodidaar hona chahiye. Har compiler, aur JSON parser, yehi karta hai.', 'Push every opening bracket. When a closing one comes, the top must be its partner. Every compiler and JSON parser does this.'),
  task({ q: ['‹valid(s)›: brackets ‹()[]{}› sahi jode mein hain to True.', '‹valid(s)›: True if the brackets ‹()[]{}› are properly paired.'], start: R`
def valid(s):
    pass

print(valid("{[()]}"))`, tests: [['valid("{[()]}")', 'True'], ['valid("(]")', 'False'], ['valid("((")', 'False'], ['valid("")', 'True'], ['valid(")(")', 'False']],
    hint: ['‹jodi = {")": "(", "]": "[", "}": "{"}›. Ant mein stack khaali hona chahiye.', '‹jodi = {")": "(", "]": "[", "}": "{"}›. The stack must be empty at the end.'], sol: R`
def valid(s):
    jodi = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif not stack or stack.pop() != jodi[ch]:
            return False
    return not stack

print(valid("{[()]}"))` }),
  quiz(['Browser ka Back button kaunsa hai?', 'Which one is the browser Back button?'], ['Queue', 'Stack', ['Dono nahi', 'Neither']], 1, ['Aakhri page pehle wapas aata hai.', 'The last page comes back first.'])
]},
{ id: 'trees', t: ['Trees aur recursion', 'Trees and recursion'], m: 30, g: ['Shaakhon wala data, aur use ek chhote function se samajhna.', 'Branching data, and handling it with one small function.'], b: [
  p('Folder ke andar folder, website ka HTML, aur ML ka decision tree: sab trees hain. Tree par recursion apne aap baithta hai: "mera jawab = mera kaam + mere bachchon ke jawab".', 'Folders inside folders, the HTML of a page, a decision tree in ML: all trees. Recursion fits naturally: "my answer = my part + my children\'s answers".'),
  run(R`
tree = {"naam": "photos", "size": 1, "bachche": [
    {"naam": "goa", "size": 40, "bachche": []},
    {"naam": "ghar", "size": 5, "bachche": [
        {"naam": "diwali", "size": 30, "bachche": []}]}]}

def kul(node):
    total = node["size"]
    for b in node["bachche"]:
        total += kul(b)
    return total

def dikhao(node, gehrai=0):
    print("  " * gehrai + node["naam"], kul(node))
    for b in node["bachche"]:
        dikhao(b, gehrai + 1)

dikhao(tree)`),
  tip('Recursion likhte waqt poora socho mat. Bas maan lo ki function chhoti problem par <b>pehle se sahi chalta hai</b>, aur use jod kar badi problem banao.', 'Do not trace the whole recursion in your head. Assume the function <b>already works</b> on the smaller problem, then combine.'),
  quiz(['Recursion mein base case na ho to?', 'What if a recursion has no base case?'], [['0 return hota hai', 'It returns 0'], ['Function khud ko bulata hi jaata hai, RecursionError', 'It keeps calling itself until RecursionError'], ['Kuch nahi hota', 'Nothing happens']], 1, ['Rukne ki condition hi nahi hai.', 'There is nothing to stop it.']),
  task({ q: ['‹depth(t)›: nested list kitni gehri hai? ‹[1, [2, [3]]]› = 3, ‹[]› = 1.', '‹depth(t)›: how deeply nested is the list? ‹[1, [2, [3]]]› = 3, ‹[]› = 1.'], start: R`
def depth(t):
    pass

print(depth([1, [2, [3]]]))`, tests: [['depth([1, [2, [3]]])', '3'], ['depth([])', '1'], ['depth([1, 2])', '1'], ['depth([[1], [[2]]])', '3']],
    hint: ['List nahi hai to 0. Warna 1 + bachchon mein sabse gehra.', 'If it is not a list, 0. Otherwise 1 + the deepest child.'], sol: R`
def depth(t):
    if not isinstance(t, list):
        return 0
    best = 0
    for x in t:
        best = max(best, depth(x))
    return 1 + best

print(depth([1, [2, [3]]]))` })
]},
{ id: 'graphs', t: ['Graphs: raasta dhoondhna', 'Graphs: finding a path'], m: 30, g: ['Dost, sheher, web pages: jo cheezein judi hain unme sabse chhota raasta.', 'Friends, cities, web pages: the shortest path between connected things.'], b: [
  p('Graph = points (nodes) aur unke beech ke connections (edges). <b>BFS</b> paani ki lehar jaisa hai: pehle 1 kadam door wale sab, phir 2 kadam. Isliye sabse chhota raasta pehle milta hai. Neural network bhi ek graph hai, aur backprop usi graph par ulta chalna hai.', 'A graph is points (nodes) and the connections between them (edges). <b>BFS</b> spreads like a ripple: first everything 1 step away, then 2 steps. So it meets the shortest path first. A neural network is a graph too, and backprop is walking it backwards.'),
  run(R`
from collections import deque

metro = {
    "Rajiv Chowk": ["Kashmere Gate", "Mandi House"],
    "Kashmere Gate": ["Rajiv Chowk", "Welcome"],
    "Mandi House": ["Rajiv Chowk", "ITO"],
    "Welcome": ["Kashmere Gate"],
    "ITO": ["Mandi House", "Lal Quila"],
    "Lal Quila": ["ITO", "Kashmere Gate"],
}

def raasta(g, a, b):
    q = deque([[a]])
    dekha = {a}
    while q:
        path = q.popleft()
        if path[-1] == b:
            return path
        for n in g[path[-1]]:
            if n not in dekha:
                dekha.add(n)          # dobara mat jao, warna gol-gol ghoomoge
                q.append(path + [n])

print(raasta(metro, "Welcome", "ITO"))`),
  p('(Ye map sirf example ke liye chhota kiya gaya hai.)', '(The map is simplified for the example.)'),
  quiz(['BFS mein ‹dekha› set na ho to?', 'What if BFS has no ‹dekha› set?'], [['Tez chalega', 'It runs faster'], ['Chakkar mein phans sakta hai', 'It can go round in circles'], ['Raasta ulta milega', 'The path comes out reversed']], 1, ['A se B, B se A, A se B... kabhi khatam nahi.', 'A to B, B to A, A to B... never ending.']),
  task({ q: ['Grid mein ‹1› zameen aur ‹0› paani hai. ‹islands(g)› bataye kitne alag tapu hain (upar, neeche, left, right jude).', 'In the grid ‹1› is land and ‹0› is water. ‹islands(g)› returns how many separate islands there are (joined up, down, left, right).'], start: R`
def islands(g):
    pass

print(islands([[1,1,0],[0,0,0],[0,0,1]]))`, tests: [['islands([[1,1,0],[0,0,0],[0,0,1]])', '2'], ['islands([[1,0,1],[1,1,1]])', '1'], ['islands([[0]])', '0'], ['islands([[1,0],[0,1]])', '2']],
    hint: ['Har 1 par ginti badhao, phir ek function se us poore tapu ko 0 kar do.', 'Count each 1 you meet, then use a function to turn that whole island into 0.'], sol: R`
def islands(g):
    g = [row[:] for row in g]
    def duba(r, c):
        if 0 <= r < len(g) and 0 <= c < len(g[0]) and g[r][c] == 1:
            g[r][c] = 0
            duba(r + 1, c)
            duba(r - 1, c)
            duba(r, c + 1)
            duba(r, c - 1)
    count = 0
    for r in range(len(g)):
        for c in range(len(g[0])):
            if g[r][c] == 1:
                count += 1
                duba(r, c)
    return count

print(islands([[1,1,0],[0,0,0],[0,0,1]]))` })
]},
{ id: 'dp', t: ['Dynamic programming', 'Dynamic programming'], m: 35, g: ['Ek hi chhoti problem ko do baar solve mat karo.', 'Never solve the same small problem twice.'], b: [
  p('DP = recursion + yaad rakhna. Teen sawaal poocho: <b>1. State</b>: chhoti problem kya hai? <b>2. Transition</b>: badi ka jawab chhoti se kaise banega? <b>3. Base</b>: sabse chhota jawab kya hai?', 'DP = recursion + memory. Ask three things: <b>1. State</b>: what is the smaller problem? <b>2. Transition</b>: how does a bigger answer come from smaller ones? <b>3. Base</b>: what is the smallest answer?'),
  p('Example: 1, 5 aur 7 ke coins se ₹10 kam se kam kitne coins mein? Laalach (sabse bada coin pehle) 7+1+1+1 = 4 dega. Sahi jawab 5+5 = 2 hai.', 'Example: make 10 with the fewest coins of 1, 5 and 7. Greed (biggest first) gives 7+1+1+1 = 4. The right answer is 5+5 = 2.'),
  run(R`
def coins(total, sikke):
    best = [0] + [None] * total          # best[x] = x banane ke kam se kam coins
    for x in range(1, total + 1):
        options = [best[x - s] + 1 for s in sikke if s <= x and best[x - s] is not None]
        best[x] = min(options) if options else None
    return best

t = coins(10, [1, 5, 7])
print(t)
print("10 ke liye:", t[10])`),
  tip('Table ko haath se kaagaz par bharo. DP tab samajh aata hai jab tum khud ‹best[6]›, ‹best[7]› nikaalte ho.', 'Fill the table by hand on paper. DP clicks when you work out ‹best[6]› and ‹best[7]› yourself.'),
  quiz(['DP kab kaam aata hai?', 'When does DP help?'], [['Jab chhoti problems baar-baar aati hain', 'When the same small problems keep coming back'], ['Jab data sorted ho', 'When the data is sorted'], ['Sirf strings mein', 'Only with strings']], 0, ['Dohraav ko yaad rakh kar bachate hain.', 'Remembering removes the repetition.']),
  task({ q: ['Edit distance: ‹dist(a, b)› bataye ki a ko b banane mein kam se kam kitne badlaav (jodo, hatao, badlo) lagenge. Spell checker isi par chalta hai.', 'Edit distance: ‹dist(a, b)› returns the fewest changes (insert, delete, replace) that turn a into b. Spell checkers use this.'], start: R`
def dist(a, b):
    pass

print(dist("chai", "chay"))`, tests: [['dist("chai", "chay")', '1'], ['dist("", "abc")', '3'], ['dist("kitten", "sitting")', '3'], ['dist("ai", "ai")', '0']],
    hint: ['‹d[i][j]› = a ke pehle i aur b ke pehle j akshar. Same ho to ‹d[i-1][j-1]›, warna 1 + teeno padosiyon mein sabse chhota.', '‹d[i][j]› = first i letters of a and first j of b. Same letter: ‹d[i-1][j-1]›. Otherwise 1 + the smallest of three neighbours.'], sol: R`
def dist(a, b):
    d = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(len(a) + 1):
        for j in range(len(b) + 1):
            if i == 0 or j == 0:
                d[i][j] = i + j
            elif a[i - 1] == b[j - 1]:
                d[i][j] = d[i - 1][j - 1]
            else:
                d[i][j] = 1 + min(d[i - 1][j - 1], d[i - 1][j], d[i][j - 1])
    return d[len(a)][len(b)]

print(dist("chai", "chay"))` })
]}
];

const mod = {
  t: ["Data structures aur algorithms", "Data structures and algorithms"],
  d: ["Big-O, stack, trees, graphs, dynamic programming.", "Big-O, stacks, trees, graphs, dynamic programming."],
  out: ["Interview aur tez code", "Interviews and fast code"],
  lessons
};
export default mod;
