// Module 1: Logic and Python basics
import { R, p, h, tip, list, bad, run, fig, trace, quiz, task } from '../blocks';

const lessons = [
{ id: 'shuruaat', t: ['Programming kya hai', 'What programming is'], m: 15,
  g: ['Apna pehla program chalao aur samjho ki computer code kaise padhta hai.', 'Run your first program and see how a computer reads code.'], b: [
  p('Program matlab instructions ki list. Jaise recipe: pehle paani ubaalo, phir patti daalo, phir doodh. Computer bahut tez hai, lekin apni taraf se kuch nahi samajhta. Jo likhoge, bilkul wahi karega, usi order mein.',
    'A program is a list of instructions. Think of a recipe: boil water, add tea leaves, add milk. A computer is very fast, but it assumes nothing. It does exactly what you write, in exactly that order.'),
  p('‹print()› screen par kuch dikhata hai. Text ko quotes ‹" "› mein likhte hain. Neeche <b>Run</b> dabao, phir apna naam likh kar dobara chalao.',
    '‹print()› shows something on the screen. Text goes inside quotes ‹" "›. Press <b>Run</b> below, then put in your own name and run it again.'),
  run(R`
print("Namaste duniya!")
print("Mera naam Aman hai")
print(5 + 3)
print("5 + 3")`),
  p('Aakhri do lines mein fark dekho. ‹5 + 3› bina quotes ke number hai, isliye jud kar 8 bana. ‹"5 + 3"› quotes mein hai, isliye Python ne use sirf text maana aur waisa hi chhaap diya.',
    'Compare the last two lines. Without quotes, ‹5 + 3› is numbers, so it became 8. ‹"5 + 3"› is in quotes, so Python treated it as plain text and printed it unchanged.'),
  h('Order badla to result badla', 'Change the order, change the result'),
  p('Python upar se neeche, ek-ek line chalata hai. ‹#› ke baad likhi baat <b>comment</b> hoti hai: insaanon ke liye note, Python use chhod deta hai.',
    'Python runs from top to bottom, one line at a time. Anything after ‹#› is a <b>comment</b>: a note for humans that Python skips.'),
  run(R`
# Chai banane ka program
print("1. Paani ubaalo")
print("2. Patti aur cheeni daalo")
print("3. Doodh daalo")
print("4. Chhaan kar piyo")`),
  bad([R`print("Hello)`, 'Quote band nahi hua. Jo quote khola hai use band bhi karo.', 'The quote was never closed. Close every quote you open.'],
      [R`Print("Hello")`, 'Python mein capital aur small alag hain. ‹print› chhota likho.', 'Python treats capital and small letters differently. Write ‹print› in lowercase.'],
      [R`print(Hello)`, 'Quotes ke bina Python ise variable samjhega aur NameError dega.', 'Without quotes Python looks for a variable called Hello and raises a NameError.']),
  quiz(['‹print("2" + "3")› kya chhaapega?', 'What does ‹print("2" + "3")› print?'], ['5', '23', '2 + 3', 'Error'], 1,
    ['Dono quotes mein hain, yaani text. Text ko ‹+› karne se wo jud jaata hai: "2" aur "3" bana "23".', 'Both are in quotes, so they are text. ‹+› on text joins it: "2" and "3" become "23".']),
  task({ q: ['Teen lines chhaapo: ‹Main Python seekh raha hoon›, phir ‹10 * 5› ka jawab (number, text nahi), phir ‹Done›.', 'Print three lines: ‹Main Python seekh raha hoon›, then the answer to ‹10 * 5› (a number, not text), then ‹Done›.'],
    start: '# yahan likho / write here\n', out: 'Main Python seekh raha hoon\n50\nDone',
    hint: ['Teen alag ‹print()›. Beech wale mein quotes mat lagana.', 'Three separate ‹print()› calls. No quotes in the middle one.'],
    sol: R`
print("Main Python seekh raha hoon")
print(10 * 5)
print("Done")` })
]},

{ id: 'logic', t: ['Logic kaise banate hain', 'How to build logic'], m: 25,
  g: ['Kisi bhi problem ko code se pehle chhote steps mein todna seekho.', 'Learn to break any problem into small steps before you write code.'], b: [
  p('Zyada log syntax par nahi, logic par atakte hain. Unhe pata hota hai ‹for› kya hai, par ye nahi ki use <b>kab</b> lagana hai. Iska ilaaj ek fixed tareeka hai, jo har language mein chalta hai.',
    'Most people get stuck on logic, not syntax. They know what ‹for› is, but not <b>when</b> to use it. The cure is a fixed method, and it works in every language.'),
  h('5 step ka tareeka', 'The 5-step method'),
  list(['<b>Samjho.</b> Problem ko apne shabdon mein bolo. Kya diya hai (input)? Kya chahiye (output)?', '<b>Understand.</b> Say the problem in your own words. What is given (input)? What is wanted (output)?'],
    ['<b>Haath se karo.</b> Ek chhota example kaagaz par solve karo.', '<b>Do it by hand.</b> Solve one small example on paper.'],
    ['<b>Steps likho.</b> Tumne haath se jo kiya, use aam bhasha mein likho. Ise pseudocode kehte hain.', '<b>Write the steps.</b> Put what you just did into plain words. This is called pseudocode.'],
    ['<b>Code likho.</b> Har step ki ek ya do line.', '<b>Write code.</b> One or two lines for each step.'],
    ['<b>Dry run karo.</b> Khud computer bano: har line ke baad har variable ki value likho.', '<b>Dry run it.</b> Be the computer: after every line, write down the value of every variable.']),
  h('Example: chai ka bill', 'Example: the tea bill'),
  p('Teen logon ne 10, 20 aur 15 rupaye ki chai li. Total kitna? Tum dimaag mein karte ho: 0 se shuru, 10 jodo, 20 jodo, 15 jodo. Yehi pseudocode hai: <b>total ko 0 rakho, har price ko total mein jodo, total dikhao.</b> Ab ise step-by-step chalta dekho.',
    'Three people had tea for 10, 20 and 15 rupees. What is the total? In your head you start at 0, add 10, add 20, add 15. That is the pseudocode: <b>set total to 0, add each price to it, show the total.</b> Now watch it run step by step.'),
  trace('chai'),
  p('‹for› abhi poora samajhna zaroori nahi, wo lesson 6 mein aayega. Bas ye dekho ki ‹total› har step par kaise badla. Jab bhi code samajh na aaye, aisa hi dry run karo.',
    'You do not need to fully understand ‹for› yet; that is lesson 6. Just notice how ‹total› changed at each step. Whenever code confuses you, dry run it like this.'),
  tip('Agar pseudocode nahi likh paa rahe, to problem abhi samajh nahi aayi. Code mat likho, step 1 par wapas jao.', 'If you cannot write the pseudocode, you have not understood the problem yet. Do not write code; go back to step 1.'),
  quiz(['Dry run ka matlab kya hai?', 'What does a dry run mean?'],
    [['Code ko bina internet ke chalana', 'Running code without internet'], ['Code ko delete karke dobara likhna', 'Deleting the code and rewriting it'], ['Kaagaz par line-by-line variables ki value track karna', 'Tracking variable values line by line on paper']], 2,
    ['Dry run mein tum khud computer bante ho. Galti yahin sabse jaldi pakdi jaati hai.', 'In a dry run you act as the computer. It is the quickest way to find a mistake.']),
  quiz(['Dry run karo: ‹a = 5›, phir ‹b = a›, phir ‹a = 9›. Ab ‹b› kya hai?', 'Dry run this: ‹a = 5›, then ‹b = a›, then ‹a = 9›. What is ‹b› now?'], ['5', '9', '14', 'Error'], 0,
    ['‹b = a› ke waqt a ki value 5 thi, wahi b mein gayi. Baad mein a badalne se b nahi badalta.', 'When ‹b = a› ran, a was 5, and that went into b. Changing a later does not change b.']),
  task({ q: ['Do variables ki value aapas mein badlo (swap), taaki ‹a› mein purana ‹b› aaye aur ‹b› mein purana ‹a›. Socho: do glass ka juice badalna ho to teesra khaali glass chahiye.', 'Swap two variables, so ‹a› holds the old ‹b› and ‹b› holds the old ‹a›. Think: to swap the juice in two glasses you need a third, empty glass.'],
    start: R`
a = 5
b = 9
# yahan swap karo / swap here

print(a, b)`, vars: [[{ a: '5', b: '9' }, '9 5'], [{ a: '1', b: '2' }, '2 1']],
    hint: ['‹temp = a› se purana a bacha lo, phir a badlo, phir b mein temp daalo.', 'Save the old a with ‹temp = a›, change a, then put temp into b.'],
    sol: R`
a = 5
b = 9
temp = a
a = b
b = temp
print(a, b)` })
]},

{ id: 'variables', t: ['Variables aur data types', 'Variables and data types'], m: 20,
  g: ['Data ko naam dekar yaad rakhna aur uski type pehchaanna.', 'Store data under a name and recognise its type.'], b: [
  p('Variable ek naam-likha dabba hai. ‹umar = 21› matlab: "umar" naam ke dabbe mein 21 rakho. Yahan ‹=› ka matlab "barabar" nahi, <b>"right side ki value left mein rakho"</b> hai.',
    'A variable is a labelled jar. ‹umar = 21› means: put 21 in the jar called "umar". Here ‹=› does not mean "is equal to"; it means <b>"put the right side into the left"</b>.'),
  run(R`
naam = "Riya"        # str: text
umar = 21            # int: poora number
height = 5.4         # float: decimal number
student = True       # bool: True ya False

print(naam, umar, height, student)
print(type(naam), type(umar), type(height), type(student))`),
  h('Value badal sakti hai', 'Values can change'),
  p('‹score = score + 10› maths mein galat lagta hai, par code mein sahi hai. Pehle right side chalti hai (purana score + 10), phir jawab usi dabbe mein wapas jaata hai.',
    '‹score = score + 10› looks wrong in maths, but it is fine in code. The right side runs first (old score + 10), then the answer goes back into the same jar.'),
  run(R`
score = 50
score = score + 10
print(score)
score += 5          # wahi kaam, chhota tareeka
print(score)`),
  h('f-string: text mein value daalna', 'f-strings: putting values inside text'),
  run(R`
naam = "Riya"
marks = 87.456
print(f"{naam} ke marks {marks} hain")
print(f"Round karke: {marks:.1f}")
print(f"5 saal baad umar: {21 + 5}")`),
  h('Ek type se doosri type', 'Converting between types'),
  p('‹"25"› text hai, ‹25› number. Text par maths nahi hota, isliye pehle ‹int()› ya ‹float()› se badlo.', '‹"25"› is text, ‹25› is a number. You cannot do maths on text, so convert it first with ‹int()› or ‹float()›.'),
  run(R`
a = "25"
print(a + a)              # text judta hai
print(int(a) + int(a))    # number judte hain
print(str(100) + " rupaye")`),
  bad([R`2naam = "Riya"`, 'Naam number se shuru nahi ho sakta. ‹naam2› likho.', 'A name cannot start with a digit. Use ‹naam2›.'],
      [R`mera naam = "Riya"`, 'Beech mein space nahi. ‹mera_naam› likho.', 'No spaces in names. Use ‹mera_naam›.'],
      [R`"Umar: " + 21`, 'Text aur number seedhe nahi judte. ‹str(21)› ya f-string lo.', 'Text and numbers do not join directly. Use ‹str(21)› or an f-string.']),
  quiz(['‹x = "10"› hai. ‹x * 3› kya dega?', 'Given ‹x = "10"›, what is ‹x * 3›?'], ['30', 'Error', '"101010"', '"30"'], 2,
    ['x text hai. Text ko 3 se multiply karna matlab use 3 baar dohrana.', 'x is text. Multiplying text by 3 repeats it 3 times.']),
  task({ q: ['‹naam› aur ‹price› diye hain. f-string se chhaapo: ‹Chai ki keemat 10 rupaye hai›. Dono values variables se aani chahiye.', 'You have ‹naam› and ‹price›. Use an f-string to print: ‹Chai ki keemat 10 rupaye hai›. Both values must come from the variables.'],
    start: R`
naam = "Chai"
price = 10
`, vars: [[{ naam: '"Chai"', price: '10' }, 'Chai ki keemat 10 rupaye hai'], [{ naam: '"Samosa"', price: '15' }, 'Samosa ki keemat 15 rupaye hai']],
    hint: ['Quote se pehle ‹f› lagao aur variable ko ‹{ }› mein likho.', 'Put ‹f› before the quote and write variables inside ‹{ }›.'],
    sol: R`
naam = "Chai"
price = 10
print(f"{naam} ki keemat {price} rupaye hai")` })
]},

{ id: 'operators', t: ['Input aur maths operators', 'Input and maths operators'], m: 25,
  g: ['User se data lena aur ‹//› aur ‹%› se numbers ko todna.', 'Take data from a user and take numbers apart with ‹//› and ‹%›.'], b: [
  p('Har program ka dhaancha ek hi hai: <b>Input, Process, Output</b>. ‹input()› user se value leta hai aur hamesha <b>text</b> deta hai. Number chahiye to ‹int()› lagao.',
    'Every program has the same shape: <b>Input, Process, Output</b>. ‹input()› takes a value from the user and always returns <b>text</b>. If you need a number, wrap it in ‹int()›.'),
  run(R`
naam = input("Tumhara naam? ")
saal = int(input("Janam ka saal? "))
print(f"{naam}, 2030 mein tum {2030 - saal} saal ke hoge")`),
  h('Saare maths operators', 'All the maths operators'),
  run(R`
print(17 + 5)
print(17 - 5)
print(17 * 5)
print(17 / 5)     # normal divide: 3.4
print(17 // 5)    # sirf poora hissa: 3
print(17 % 5)     # bacha hua (remainder): 2
print(2 ** 10)    # power: 2 ki power 10`),
  h('‹//› aur ‹%›: logic ke do sabse kaam ke tools', '‹//› and ‹%›: two of the most useful tools in logic'),
  p('17 toffee 5 bachchon mein baanto. Har ek ko 3 mili (‹17 // 5›) aur 2 bachi (‹17 % 5›). Isi idea se bahut saari problems khulti hain:',
    'Share 17 toffees among 5 children. Each gets 3 (‹17 // 5›) and 2 are left (‹17 % 5›). This one idea unlocks many problems:'),
  list(['‹n % 2 == 0› matlab n even hai', '‹n % 2 == 0› means n is even'], ['‹n % 10› number ka aakhri digit deta hai: 472 se 2', '‹n % 10› gives the last digit: 2 from 472'],
    ['‹n // 10› aakhri digit hata deta hai: 472 se 47', '‹n // 10› removes the last digit: 47 from 472'], ['‹(i + 1) % 7› ghoom kar wapas aata hai, jaise hafte ke din', '‹(i + 1) % 7› wraps around, like days of the week']),
  run(R`
minutes = 135
ghante = minutes // 60
bache = minutes % 60
print(f"{minutes} minute = {ghante} ghante {bache} minute")

n = 472
print("Aakhri digit:", n % 10)
print("Baaki number:", n // 10)`),
  h('Kaun pehle chalega', 'What runs first'),
  p('Pehle ‹( )›, phir ‹**›, phir ‹* / // %›, phir ‹+ -›. Shak ho to bracket lagao.', 'First ‹( )›, then ‹**›, then ‹* / // %›, then ‹+ -›. When in doubt, add brackets.'),
  run(R`
print(2 + 3 * 4)
print((2 + 3) * 4)
print(0.1 + 0.2)   # decimal thoda sa hil sakta hai`),
  tip('‹0.1 + 0.2› ka jawab ‹0.30000000000000004› bug nahi hai. Computer decimals ko binary mein rakhta hai, jahan 0.1 poora nahi aata. ML mein ye yaad rakhna: do floats ko ‹==› se compare mat karo.', '‹0.1 + 0.2› giving ‹0.30000000000000004› is not a bug. Computers store decimals in binary, where 0.1 does not fit exactly. Remember this for ML: do not compare two floats with ‹==›.'),
  quiz(['‹29 % 6› kya hai?', 'What is ‹29 % 6›?'], ['4', '4.83', '5', '0'], 2, ['6 × 4 = 24, aur 29 − 24 = 5 bacha.', '6 × 4 = 24, and 29 − 24 leaves 5.']),
  task({ q: ['‹n› teen digit ka number hai. Uske teeno digits ka jod chhaapo. 472 ke liye 13.', '‹n› is a three-digit number. Print the sum of its digits. For 472 that is 13.'],
    start: R`
n = 472
`, vars: [[{ n: '472' }, '13'], [{ n: '105' }, '6'], [{ n: '999' }, '27']],
    hint: ['Aakhri: ‹n % 10›. Beech: ‹n // 10 % 10›. Pehla: ‹n // 100›.', 'Last: ‹n % 10›. Middle: ‹n // 10 % 10›. First: ‹n // 100›.'],
    sol: R`
n = 472
aakhri = n % 10
beech = n // 10 % 10
pehla = n // 100
print(pehla + beech + aakhri)` })
]},

{ id: 'conditions', t: ['Faisla lena: if, elif, else', 'Making decisions: if, elif, else'], m: 25,
  g: ['Program ko alag haalat mein alag kaam karwana.', 'Make a program do different things in different situations.'], b: [
  p('"Agar baarish hai to chhata lo, warna mat lo." Yehi ‹if/else› hai. Condition ka jawab sirf ‹True› ya ‹False› hota hai.', '"If it is raining take an umbrella, otherwise do not." That is ‹if/else›. A condition is only ever ‹True› or ‹False›.'),
  run(R`
print(10 > 5)
print(10 == 5)    # barabar hai kya?
print(10 != 5)    # alag hai kya?
print(5 >= 5)`),
  p('‹if› ke baad ‹:› aata hai aur andar ki lines 4 space andar hoti hain. Yehi space (indentation) Python ko batata hai ki kaun si line ‹if› ke andar hai. Baaki languages mein iske liye ‹{ }› hota hai.', '‹if› ends with ‹:› and the lines inside are indented by 4 spaces. That indentation tells Python which lines belong to the ‹if›. Many other languages use ‹{ }› for this.'),
  trace('grade'),
  p('Python upar se check karta hai aur <b>jo pehli condition True mile, sirf wahi block</b> chalata hai. Isliye order zaroori hai: agar ‹marks >= 40› sabse upar hota, to 95 wala bhi "C" pata.', 'Python checks from the top and runs <b>only the first block whose condition is True</b>. So order matters: if ‹marks >= 40› came first, even 95 would get a "C".'),
  h('and, or, not', 'and, or, not'),
  list(['‹and›: dono True hone chahiye', '‹and›: both must be True'], ['‹or›: ek bhi True ho to chalega', '‹or›: at least one must be True'], ['‹not›: ulta kar deta hai', '‹not›: flips it']),
  run(R`
umar = 20
ticket = True

if umar >= 18 and ticket:
    print("Andar aa jao")
else:
    print("Entry nahi milegi")

din = "Sunday"
if din == "Saturday" or din == "Sunday":
    print("Chhutti!")`),
  bad([R`if x = 5:`, '‹=› value rakhta hai, ‹==› compare karta hai. ‹if x == 5:› likho.', '‹=› stores, ‹==› compares. Write ‹if x == 5:›.'],
      [R`if din == "Sat" or "Sun":`, 'Ye hamesha True hota hai, kyunki khaali na ho to text True maana jaata hai. Dono taraf poora likho: ‹din == "Sat" or din == "Sun"›.', 'This is always True, because non-empty text counts as True. Write both sides in full: ‹din == "Sat" or din == "Sun"›.']),
  quiz(['‹x = 15›. ‹if x > 10: print("A")› ke baad ‹elif x > 5: print("B")›. Kya chhapega?', '‹x = 15›. ‹if x > 10: print("A")› followed by ‹elif x > 5: print("B")›. What prints?'], ['A', 'B', ['A aur B', 'A and B'], ['Kuch nahi', 'Nothing']], 0, ['Pehli condition True thi, isliye ‹elif› check hi nahi hua.', 'The first condition was True, so the ‹elif› was never checked.']),
  task({ q: ['‹n› 3 aur 5 dono se divide ho to ‹FizzBuzz›, sirf 3 se ho to ‹Fizz›, sirf 5 se ho to ‹Buzz›, warna number hi chhaapo.', 'If ‹n› divides by both 3 and 5 print ‹FizzBuzz›, only 3 ‹Fizz›, only 5 ‹Buzz›, otherwise print the number.'],
    start: R`
n = 15
`, vars: [[{ n: '15' }, 'FizzBuzz'], [{ n: '9' }, 'Fizz'], [{ n: '20' }, 'Buzz'], [{ n: '7' }, '7']],
    hint: ['Sabse khaas condition (dono wali) sabse upar rakho.', 'Put the most specific condition (both) at the top.'],
    sol: R`
n = 15
if n % 3 == 0 and n % 5 == 0:
    print("FizzBuzz")
elif n % 3 == 0:
    print("Fizz")
elif n % 5 == 0:
    print("Buzz")
else:
    print(n)` })
]},

{ id: 'loops', t: ['Dohrana: for aur while', 'Repeating: for and while'], m: 35,
  g: ['Ek hi kaam ko hazaar baar karwana, bina hazaar line likhe.', 'Do something a thousand times without writing a thousand lines.'], b: [
  p('Jab pata ho kitni baar karna hai, ‹for› lo. Jab tak koi condition sach hai tab tak karna ho, ‹while› lo.', 'Use ‹for› when you know how many times. Use ‹while› when you want to continue as long as something is true.'),
  run(R`
for i in range(5):          # 0,1,2,3,4 (5 nahi aata)
    print(i, end=" ")
print()
for i in range(1, 6):       # 1 se 5
    print(i, end=" ")
print()
for i in range(10, 0, -2):  # ulta, 2-2 karke
    print(i, end=" ")`),
  tip('‹range(a, b)› mein ‹b› kabhi shaamil nahi hota. 1 se 10 chahiye to ‹range(1, 11)› likho. Beginners ki sabse common galti yehi hai.', '‹range(a, b)› never includes ‹b›. For 1 to 10 write ‹range(1, 11)›. This is one of the most common beginner mistakes.'),
  h('while: jab tak condition sach hai', 'while: as long as the condition holds'),
  p('Number ke digits ka jod: aakhri digit nikaalo (‹% 10›), jodo, phir use hata do (‹// 10›). Jab number 0 ho jaaye, ruk jao. Lesson 4 ka trick ab kisi bhi lambai ke number par chalega.', 'Summing digits: take the last digit (‹% 10›), add it, then remove it (‹// 10›). Stop when the number becomes 0. The lesson 4 trick now works for a number of any length.'),
  trace('digits'),
  h('break aur continue', 'break and continue'),
  run(R`
for n in range(1, 11):
    if n == 3:
        continue      # 3 ko chhodo, aage badho
    if n == 7:
        break         # loop yahin khatam
    print(n)`),
  h('Loop ke andar loop', 'A loop inside a loop'),
  p('Bahar wala loop <b>row</b> chalata hai, andar wala us row ke <b>column</b>. Bahar ek baar chale, to andar wala poora chalta hai. Matrix aur neural network ki maths isi par bani hai.', 'The outer loop handles <b>rows</b>, the inner one the <b>columns</b> of that row. For each outer step, the inner loop runs completely. The maths of matrices and neural networks is built on this.'),
  run(R`
for row in range(1, 5):
    for col in range(row):
        print("*", end=" ")
    print()           # row khatam, nayi line`),
  bad(["n = 5\nwhile n > 0:\n    print(n)", 'n kabhi kam nahi hota, isliye loop kabhi nahi rukta. Andar ‹n = n - 1› chahiye. (Is page par aisa loop kuch second baad khud rok diya jaata hai.)', 'n never shrinks, so the loop never ends. It needs ‹n = n - 1› inside. (On this page such a loop is stopped after a few seconds.)']),
  quiz(['‹for i in range(2, 10, 3)› mein i kya-kya banega?', 'What values does i take in ‹for i in range(2, 10, 3)›?'], ['2, 3, 4', '2, 5, 8, 11', '3, 6, 9', '2, 5, 8'], 3, ['2 se shuru, 3-3 karke, aur 10 se pehle ruko.', 'Start at 2, step by 3, stop before 10.']),
  task({ q: ['‹n› ka factorial nikaalo: ‹5! = 5×4×3×2×1 = 120›.', 'Find the factorial of ‹n›: ‹5! = 5×4×3×2×1 = 120›.'], start: R`
n = 5
`, vars: [[{ n: '5' }, '120'], [{ n: '1' }, '1'], [{ n: '7' }, '5040']],
    hint: ['Jod mein 0 se shuru karte hain. Guna mein 0 se shuru karoge to sab 0 ho jaayega, isliye 1 se karo.', 'Sums start at 0. If a product starts at 0 everything becomes 0, so start at 1.'],
    sol: R`
n = 5
result = 1
for i in range(1, n + 1):
    result = result * i
print(result)` }),
  task({ q: ['‹n› prime hai to ‹Prime›, warna ‹Not prime› chhaapo. Prime wo hai jo sirf 1 aur khud se divide ho.', 'Print ‹Prime› if ‹n› is prime, otherwise ‹Not prime›. A prime divides only by 1 and itself.'], start: R`
n = 13
`, vars: [[{ n: '13' }, 'Prime'], [{ n: '12' }, 'Not prime'], [{ n: '2' }, 'Prime'], [{ n: '49' }, 'Not prime'], [{ n: '1' }, 'Not prime']],
    hint: ['Maan lo prime hai (‹prime = n > 1›). 2 se n-1 tak check karo, koi divide kare to ‹False› kar do.', 'Assume it is prime (‹prime = n > 1›). Check 2 to n-1, and set it to ‹False› if anything divides it.'],
    sol: R`
n = 13
prime = n > 1
for d in range(2, n):
    if n % d == 0:
        prime = False
        break
if prime:
    print("Prime")
else:
    print("Not prime")` })
]},

{ id: 'strings', t: ['Strings: text ke saath kaam', 'Strings: working with text'], m: 25,
  g: ['Text ko kaatna, saaf karna aur ginna. LLM ka kachcha maal yehi hai.', 'Slice, clean and count text. This is the raw material of LLMs.'], b: [
  p('String characters ki line hai. Har character ka number (index) hota hai, aur ginti <b>0 se</b> shuru hoti hai. ‹-1› matlab aakhri.', 'A string is a row of characters. Each one has a number (index), and counting starts <b>at 0</b>. ‹-1› means the last one.'),
  run(R`
s = "PYTHON"
print(s[0])       # P
print(s[-1])      # N
print(s[0:3])     # PYT (index 3 shaamil nahi)
print(s[3:])      # HON
print(s[::-1])    # NOHTYP, ulta
print(len(s))     # 6`),
  h('Kaam ke methods', 'Useful methods'),
  run(R`
line = "  Mujhe AI seekhna hai  "
saaf = line.strip().lower()     # kinaare ki space hatao, chhota karo
print(saaf)
words = saaf.split()            # space par todo
print(words)
print("-".join(words))          # wapas jodo
print(saaf.replace("ai", "python"))
print("seekhna" in saaf)
print("chai chai coffee".count("chai"))`),
  p('LLM bhi sabse pehle yehi karta hai: text ko chhote tukdon mein todta hai, jinhe <b>tokens</b> kehte hain, aur har tukde ko number deta hai. ‹ord()› dikhata hai ki har character ke peeche pehle se ek number hai.', 'An LLM starts in the same way: it splits text into small pieces called <b>tokens</b> and gives each one a number. ‹ord()› shows that every character already has a number behind it.'),
  run(R`
for ch in "AI":
    print(ch, ord(ch))
print(chr(72) + chr(105))`),
  bad([R`s = "cat"
s[0] = "b"`, 'String badli nahi ja sakti (immutable). Nayi banao: ‹s = "b" + s[1:]›.', 'Strings cannot be changed in place (immutable). Make a new one: ‹s = "b" + s[1:]›.']),
  quiz(['‹"machine"[1:4]› kya hai?', 'What is ‹"machine"[1:4]›?'], ['mac', 'ach', 'achi', 'mach'], 1, ['Index 1, 2, 3 yaani a, c, h. Index 4 shaamil nahi hota.', 'Indexes 1, 2, 3 are a, c, h. Index 4 is not included.']),
  task({ q: ['‹s› mein kitne vowels (a, e, i, o, u) hain? Capital letters bhi gino.', 'How many vowels (a, e, i, o, u) are in ‹s›? Count capital letters too.'], start: R`
s = "Artificial Intelligence"
`, vars: [[{ s: '"Artificial Intelligence"' }, '10'], [{ s: '"PYTHON"' }, '1'], [{ s: '"xyz"' }, '0']],
    hint: ['Counter 0 se. ‹for ch in s.lower():› phir ‹if ch in "aeiou":›.', 'Counter from 0. ‹for ch in s.lower():› then ‹if ch in "aeiou":›.'],
    sol: R`
s = "Artificial Intelligence"
count = 0
for ch in s.lower():
    if ch in "aeiou":
        count += 1
print(count)` })
]},

{ id: 'lists', t: ['Lists: bahut saara data', 'Lists: lots of data'], m: 30,
  g: ['Kai values ek jagah rakhna, badalna aur chhaantna.', 'Keep, change and filter many values in one place.'], b: [
  p('100 students ke marks ke liye 100 variables nahi banate. Ek list banate hain. Index aur slice string jaise hi hain, bas list ko <b>badal</b> sakte ho.', 'You do not make 100 variables for 100 students. You make one list. Indexes and slices work as in strings, but a list <b>can be changed</b>.'),
  run(R`
marks = [72, 45, 90]
marks.append(66)        # end mein jodo
marks[1] = 50           # badlo
print(marks)
print(marks.pop())      # aakhri nikaalo
print(len(marks), sum(marks), max(marks), min(marks))
print(sorted(marks, reverse=True))`),
  h('List par ghoomna', 'Going through a list'),
  run(R`
naam = ["Riya", "Aman", "Zoya"]
marks = [90, 72, 85]

for i, n in enumerate(naam):    # index aur value dono
    print(i, n)
for n, m in zip(naam, marks):   # do list saath-saath
    print(n, "ko", m, "mile")`),
  h('List comprehension', 'List comprehension'),
  p('Loop se nayi list banane ka chhota tareeka. Padho aise: "har x ke liye, agar condition sach hai, to x*x rakho."', 'A short way to build a new list from a loop. Read it as: "for each x, if the condition holds, keep x*x."'),
  run(R`
nums = [1, 2, 3, 4, 5, 6]

result = []
for x in nums:
    if x % 2 == 0:
        result.append(x * x)
print(result)

print([x * x for x in nums if x % 2 == 0])   # wahi kaam`),
  h('List ke andar list: matrix', 'Lists inside a list: a matrix'),
  p('Photo, table aur neural network ke weights, sab numbers ki matrix hain. ‹m[1][2]› matlab row 1, column 2.', 'Photos, tables and neural network weights are all matrices of numbers. ‹m[1][2]› means row 1, column 2.'),
  run(R`
m = [[1, 2, 3],
     [4, 5, 6]]
print(m[1][2])
for row in m:
    print(sum(row))

# dot product: poore ML ki sabse zaroori maths
a = [1, 2, 3]
b = [4, 5, 6]
print(sum(x * y for x, y in zip(a, b)))   # 1*4 + 2*5 + 3*6`),
  bad([R`a = [1, 2]
b = a
b.append(3)   # a bhi badal gaya!`, 'Dono naam ek hi list ko dikhate hain. Alag copy chahiye to ‹b = a.copy()›.', 'Both names point to the same list. For a separate copy use ‹b = a.copy()›.'],
    [R`nums = nums.sort()`, '‹.sort()› list ko wahin sort karta hai aur ‹None› deta hai. Sirf ‹nums.sort()› likho.', '‹.sort()› sorts in place and returns ‹None›. Write just ‹nums.sort()›.']),
  quiz(['‹a = [5, 6, 7]›. ‹a[3]› kya dega?', '‹a = [5, 6, 7]›. What does ‹a[3]› give?'], ['7', '0', 'IndexError', 'None'], 2, ['3 items ke index 0, 1, 2 hain. Index 3 hai hi nahi.', 'Three items have indexes 0, 1, 2. There is no index 3.']),
  task({ q: ['‹nums› ka average nikaalo, phir sirf wo numbers list mein chhaapo jo average se bade hain.', 'Find the average of ‹nums›, then print a list of only the numbers greater than the average.'], start: R`
nums = [10, 20, 30, 40]
`, vars: [[{ nums: '[10, 20, 30, 40]' }, '[30, 40]'], [{ nums: '[5, 5, 5]' }, '[]'], [{ nums: '[1, 100, 2]' }, '[100]']],
    hint: ['‹avg = sum(nums) / len(nums)›, phir comprehension mein ‹if x > avg›.', '‹avg = sum(nums) / len(nums)›, then a comprehension with ‹if x > avg›.'],
    sol: R`
nums = [10, 20, 30, 40]
avg = sum(nums) / len(nums)
print([x for x in nums if x > avg])` })
]},

{ id: 'dicts', t: ['Dictionary, set aur tuple', 'Dictionaries, sets and tuples'], m: 25,
  g: ['Naam se data dhoondhna aur har kaam ke liye sahi dabba chunna.', 'Look data up by name and choose the right container.'], b: [
  p('List mein number (index) se dhoondhte hain. Dictionary mein <b>naam (key)</b> se, jaise phone book. Lakhon entries mein bhi ye lagbhag turant dhoondh leti hai.', 'In a list you look up by number (index). In a dictionary you look up by <b>name (key)</b>, like a phone book. Even with millions of entries it finds things almost instantly.'),
  run(R`
student = {"naam": "Riya", "marks": 90}
print(student["naam"])
student["city"] = "Pune"         # naya jodo
student["marks"] = 95            # badlo
print(student.get("phone", "nahi pata"))   # key na ho to default
for key, value in student.items():
    print(key, "->", value)`),
  h('Ginti ka pattern', 'The counting pattern'),
  p('Ye pattern interview, data analysis aur LLM, teeno mein aata hai. ‹count.get(w, 0)› matlab: ab tak ki ginti do, aur pehli baar hai to 0.', 'This pattern shows up in interviews, data analysis and LLMs alike. ‹count.get(w, 0)› means: give the count so far, or 0 if this is the first time.'),
  trace('count'),
  h('Set aur tuple', 'Sets and tuples'),
  run(R`
nums = [3, 1, 3, 2, 1]
print(len(set(nums)))        # set duplicate hata deta hai
a = {1, 2, 3}
b = {2, 3, 4}
print(sorted(a & b))         # dono mein
print(sorted(a | b))         # kisi mein bhi

point = (10, 20)             # tuple: badal nahi sakta
x, y = point                 # khol kar do variable
print(x + y)`),
  h('Kaunsa kab', 'Which one when'),
  list(['<b>List</b>: order chahiye, badalna hai. Jaise marks.', '<b>List</b>: order matters and it changes. Like marks.'], ['<b>Dict</b>: naam se value dhoondhni hai. Jaise phone book.', '<b>Dict</b>: find a value by name. Like a phone book.'],
    ['<b>Set</b>: sirf unique cheezein, ya "hai ya nahi" check.', '<b>Set</b>: unique items only, or "is it there?" checks.'], ['<b>Tuple</b>: fixed cheez jo badalni nahi chahiye. Jaise (x, y).', '<b>Tuple</b>: something fixed that must not change. Like (x, y).']),
  quiz(['‹d = {"a": 1}›. ‹d["b"]› kya karega?', '‹d = {"a": 1}›. What does ‹d["b"]› do?'], ['KeyError', ['0 dega', 'Gives 0'], ['None dega', 'Gives None'], ['Nayi key banayega', 'Creates a new key']], 0, ['Key nahi mili to KeyError. Bachne ke liye ‹d.get("b")› lo.', 'A missing key raises KeyError. Use ‹d.get("b")› to avoid it.']),
  task({ q: ['‹text› mein sabse zyada baar aane wala word chhaapo.', 'Print the word that appears most often in ‹text›.'], start: R`
text = "chai coffee chai paani chai coffee"
`, vars: [[{ text: '"chai coffee chai paani chai coffee"' }, 'chai'], [{ text: '"ai ml ml"' }, 'ml']],
    hint: ['Pehle ginti ka dict banao. Phir ‹max(count, key=count.get)›, ya loop se sabse bada dhoondho.', 'Build the count dict first. Then ‹max(count, key=count.get)›, or find the largest with a loop.'],
    sol: R`
text = "chai coffee chai paani chai coffee"
count = {}
for w in text.split():
    count[w] = count.get(w, 0) + 1
print(max(count, key=count.get))` })
]},

{ id: 'functions', t: ['Functions: apne tools banana', 'Functions: building your own tools'], m: 30,
  g: ['Code ko naam dekar baar-baar istemaal karna.', 'Give code a name and use it again and again.'], b: [
  p('Function ek machine hai: andar kuch daalo (<b>parameters</b>), wo kaam kare, bahar kuch de (<b>return</b>). Maths ka ‹f(x) = 2x + 1› bhi yehi hai, aur neural network bhi ek bahut bada function hi hai.', 'A function is a machine: put something in (<b>parameters</b>), it works, and gives something out (<b>return</b>). ‹f(x) = 2x + 1› in maths is the same thing, and a neural network is just one very big function.'),
  trace('func'),
  p('Dekho: function ke andar ke dabbe (‹price›, ‹tax›) alag hain. Function khatam hote hi wo gayab ho jaate hain. Ise <b>scope</b> kehte hain.', 'Notice that the jars inside the function (‹price›, ‹tax›) are separate. They disappear when the function ends. This is called <b>scope</b>.'),
  h('return aur print alag hain', 'return is not print'),
  p('‹print› sirf dikhata hai. ‹return› value <b>wapas deta hai</b>, taaki aage use ho sake. Return likhna bhool gaye to function ‹None› deta hai.', '‹print› only shows. ‹return› <b>hands the value back</b> so you can use it later. If you forget to return, the function gives ‹None›.'),
  run(R`
def jodo(a, b):
    return a + b

def dikhao(a, b):
    print(a + b)

x = jodo(2, 3)
print(x * 10)
y = dikhao(2, 3)
print(y)`),
  h('Default value aur kai jawab', 'Default values and several results'),
  run(R`
def namaste(naam, msg="Kaise ho?"):
    return f"Namaste {naam}! {msg}"

print(namaste("Riya"))
print(namaste("Aman", "Chalo padhte hain"))

def stats(nums):
    return min(nums), max(nums), sum(nums) / len(nums)

chhota, bada, avg = stats([10, 20, 60])
print(chhota, bada, avg)`),
  h('Function jo khud ko bulaye: recursion', 'A function that calls itself: recursion'),
  p('‹5! = 5 × 4!›, aur ‹4! = 4 × 3!›. Har baar problem chhoti hoti hai, jab tak rukne wali condition (<b>base case</b>) na aaye.', '‹5! = 5 × 4!›, and ‹4! = 4 × 3!›. The problem gets smaller each time until it reaches a stopping condition (the <b>base case</b>).'),
  run(R`
def fact(n):
    if n <= 1:              # base case
        return 1
    return n * fact(n - 1)  # chhoti problem

print(fact(5))`),
  quiz(['Function mein ‹return› ke baad likhi line ka kya hota hai?', 'What happens to a line written after ‹return› in a function?'], [['Wo baad mein chalti hai', 'It runs later'], ['Wo kabhi nahi chalti', 'It never runs'], ['Error aata hai', 'It causes an error']], 1, ['‹return› par function turant khatam ho jaata hai.', 'The function ends immediately at ‹return›.']),
  task({ q: ['‹is_palindrome(s)› banao: ulta padhne par bhi same ho to ‹True›. Capital/small aur space ignore karo.', 'Write ‹is_palindrome(s)›: return ‹True› if it reads the same backwards. Ignore case and spaces.'], start: R`
def is_palindrome(s):
    pass

print(is_palindrome("Nitin"))`, tests: [['is_palindrome("Nitin")', 'True'], ['is_palindrome("Never odd or even")', 'True'], ['is_palindrome("python")', 'False']],
    hint: ['‹s = s.lower().replace(" ", "")›, phir ‹s == s[::-1]› return karo.', '‹s = s.lower().replace(" ", "")›, then return ‹s == s[::-1]›.'],
    sol: R`
def is_palindrome(s):
    s = s.lower().replace(" ", "")
    return s == s[::-1]

print(is_palindrome("Nitin"))` })
]},

{ id: 'patterns', t: ['Logic ke 6 patterns', '6 patterns of logic'], m: 40,
  g: ['Zyadatar shuruaati problems inhi patterns se bani hain. Inhe pehchaano.', 'Most beginner problems are made from these patterns. Learn to spot them.'], b: [
  p('Nayi problem dekh kar poochho: "Ye kaunsa pattern hai?" Kai baar do patterns jud kar jawab bante hain.', 'When you see a new problem ask: "Which pattern is this?" Often the answer is two patterns joined together.'),
  h('1. Jodte jao (accumulator) aur 2. Ginte jao (counter)', '1. Accumulator and 2. Counter'),
  run(R`
nums = [4, 9, 2, 7]
total = 0
count = 0
for x in nums:
    total += x         # jodte jao
    if x > 3:
        count += 1     # ginte jao
print(total, count)`),
  h('3. Ab tak ka sabse bada (best so far)', '3. Best so far'),
  p('Pehle ko sabse bada maan lo. Aage koi usse bada mile to badal do.', 'Assume the first is the largest. Whenever you meet a bigger one, replace it.'),
  trace('best'),
  h('4. Mila ya nahi (flag)', '4. Found or not (flag)'),
  run(R`
nums = [4, 9, 2, 7]
mila = False
for x in nums:
    if x == 2:
        mila = True
        break          # mil gaya, aage dekhna bekaar
print(mila)`),
  h('5. Dono taraf se (two pointers)', '5. From both ends (two pointers)'),
  p('Sorted list mein do number dhoondho jinka jod target ho. Jod chhota hai to left badhao, bada hai to right ghatao.', 'In a sorted list, find two numbers that add to a target. If the sum is too small move left up; if too big move right down.'),
  trace('two'),
  h('6. Yaad rakho (hash map)', '6. Remember it (hash map)'),
  p('List sorted na ho to jo dekh chuke ho use yaad rakho. Har number ke liye poochho: "mera saathi pehle aaya tha?" Do nested loops ki jagah ek hi loop lagta hai.', 'If the list is not sorted, remember what you have seen. For each number ask: "did my partner come earlier?" One loop replaces two nested ones.'),
  run(R`
nums = [8, 3, 11, 6]
target = 14
dekha = set()
for x in nums:
    if target - x in dekha:
        print(target - x, x)
        break
    dekha.add(x)`),
  h('Wahi logic, har language mein', 'The same logic in every language'),
  p('"Sabse bada" wala pattern chaar languages mein. Sirf likhne ka dhang badla, logic nahi. Isiliye logic ek baar seekh lo to nayi language jaldi aa jaati hai.', 'The "best so far" pattern in four languages. Only the spelling changed, not the logic. That is why a new language comes quickly once you know the logic.'),
  { k: 'langs', tabs: [
    ['Python', R`nums = [4, 9, 2, 7]
best = nums[0]
for x in nums:
    if x > best:
        best = x
print(best)`],
    ['JavaScript', R`const nums = [4, 9, 2, 7];
let best = nums[0];
for (const x of nums) {
  if (x > best) {
    best = x;
  }
}
console.log(best);`],
    ['Java', R`int[] nums = {4, 9, 2, 7};
int best = nums[0];
for (int x : nums) {
    if (x > best) {
        best = x;
    }
}
System.out.println(best);`],
    ['C++', R`vector<int> nums = {4, 9, 2, 7};
int best = nums[0];
for (int x : nums) {
    if (x > best) {
        best = x;
    }
}
cout << best;`]] },
  quiz(['"List mein kitne students fail hain?" Kaunsa pattern?', '"How many students in the list failed?" Which pattern?'], [['Sabse bada', 'Best so far'], ['Dono taraf se', 'Two pointers'], ['Ginte jao', 'Counter']], 2, ['"Kitne" sunte hi counter: condition sach ho to 1 jodo.', '"How many" means a counter: add 1 whenever the condition is true.']),
  task({ q: ['‹second(nums)› banao jo <b>doosra sabse bada</b> number de. ‹sort› mat use karo. Duplicate sabse bade ko ek hi maano. Do alag numbers hamesha honge.', 'Write ‹second(nums)› that returns the <b>second largest</b> number. Do not use ‹sort›. Treat duplicates of the largest as one. There are always at least two different numbers.'], start: R`
def second(nums):
    pass

print(second([4, 9, 2, 7]))`, tests: [['second([4, 9, 2, 7])', '7'], ['second([1, 2])', '1'], ['second([5, 5, 3])', '3'], ['second([-1, -5, -3])', '-3']],
    hint: ['Do dabbe: ‹best› aur ‹dusra›, dono ‹None› se shuru. Naya best mile to purana best dusra ban jaata hai.', 'Two jars: ‹best› and ‹dusra›, both starting at ‹None›. When a new best appears, the old best becomes second.'],
    sol: R`
def second(nums):
    best = None
    dusra = None
    for x in nums:
        if best is None or x > best:
            dusra = best
            best = x
        elif x != best and (dusra is None or x > dusra):
            dusra = x
    return dusra

print(second([4, 9, 2, 7]))` })
]},

{ id: 'debugging', t: ['Error padhna aur debugging', 'Reading errors and debugging'], m: 20,
  g: ['Error se darna band karo. Wo batata hai galti kahan hai.', 'Stop fearing errors. They tell you where the mistake is.'], b: [
  p('Error message <b>neeche se</b> padho: pehle type (jaise ‹NameError›), phir message, phir line number. Teen tarah ki galtiyan hoti hain:', 'Read an error <b>from the bottom</b>: first the type (like ‹NameError›), then the message, then the line number. There are three kinds of mistake:'),
  list(['<b>Syntax error</b>: likhne ka tareeka galat, program shuru hi nahi hota', '<b>Syntax error</b>: written wrongly, so the program never starts'], ['<b>Runtime error</b>: chalte-chalte ruk gaya, jaise 0 se divide', '<b>Runtime error</b>: it stops midway, for example dividing by 0'], ['<b>Logic error</b>: chalta hai par jawab galat. Sabse mushkil, dry run se pakdo', '<b>Logic error</b>: it runs but the answer is wrong. The hardest kind; catch it with a dry run']),
  p('Ye code jaan-boojh kar toota hai. Chalao, error padho, theek karo.', 'This code is broken on purpose. Run it, read the error, fix it.'),
  run(R`
total = 100
print(totl)`),
  h('print se jaasoosi', 'Detective work with print'),
  p('Average galat aa raha hai. Beech mein ‹print› lagao aur dekho kahan value bigdi. Yahan galti ye hai ki ‹count› 1 se shuru hua.', 'The average is wrong. Add ‹print› in the middle and see where the value goes off. Here the mistake is that ‹count› starts at 1.'),
  run(R`
nums = [10, 20, 30]
total = 0
count = 1
for x in nums:
    total += x
    count += 1
    print("debug:", x, total, count)
print("Average:", total / count)`),
  h('try / except: error ko sambhalna', 'try / except: handling errors'),
  run(R`
def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "0 se divide nahi hota"

print(safe_divide(10, 2))
print(safe_divide(10, 0))`),
  tip('Atak jao to code kisi ko (ya deewar ko) line-by-line zor se samjhao. Aadhi galtiyan bolte-bolte mil jaati hain. Ise rubber duck debugging kehte hain.', 'When stuck, explain the code out loud line by line, to a friend or a wall. Many mistakes reveal themselves as you talk. This is called rubber duck debugging.'),
  quiz(['‹int("abc")› kaunsa error dega?', 'Which error does ‹int("abc")› give?'], ['TypeError', 'ValueError', 'SyntaxError', 'KeyError'], 1, ['Type sahi hai (text), par uski <b>value</b> number nahi ban sakti.', 'The type is right (text), but its <b>value</b> cannot become a number.']),
  task({ q: ['Is code mein 3 galtiyan hain. Theek karo taaki 1 se n tak ka jod aaye. ‹n = 5› par 15.', 'This code has 3 mistakes. Fix it so it gives the sum from 1 to n. For ‹n = 5› that is 15.'], start: R`
n = 5
total = 1
for i in range(1, n)
    total + i
print(total)`, vars: [[{ n: '5' }, '15'], [{ n: '10' }, '55'], [{ n: '1' }, '1']],
    hint: ['‹:› dekho, phir range ka end, phir total mein value wapas ja rahi hai ya nahi, aur shuruaat 0 se hai kya.', 'Check the ‹:›, then where range ends, then whether the value goes back into total, and whether it starts at 0.'],
    sol: R`
n = 5
total = 0
for i in range(1, n + 1):
    total += i
print(total)` })
]},

{ id: 'pehla-ml', t: ['Project: pehla ML model', 'Project: your first ML model'], m: 40,
  g: ['Bina kisi library ke machine ko data se seekhte dekho.', 'Watch a machine learn from data, with no library at all.'], b: [
  p('Normal program mein rule <b>tum</b> likhte ho. Machine learning mein tum data dete ho aur <b>machine rule khud dhoondhti hai</b>.', 'In a normal program <b>you</b> write the rule. In machine learning you give data and <b>the machine finds the rule</b>.'),
  p('Data: 1 ghanta padhne par 10 marks, 2 par 20, 3 par 30, 4 par 40. Hamara model hai ‹marks = w × ghante›. Machine ko sirf sahi ‹w› dhoondhna hai. Pehle tum khud koshish karo: slider hilao aur error ko sabse chhota karo.', 'Data: 1 hour of study gives 10 marks, 2 gives 20, 3 gives 30, 4 gives 40. Our model is ‹marks = w × hours›. The machine only has to find the right ‹w›. Try it yourself first: move the slider and make the error as small as you can.'),
  fig('fit'),
  h('Error kaise naapte hain', 'How we measure error'),
  p('Har point par (andaaza − asli) nikaalo, square karo taaki minus khatam ho, phir average lo. Ise <b>Mean Squared Error</b> kehte hain. Isi ek number ko chhota karna "training" hai.', 'At each point take (guess − actual), square it to remove minus signs, then average. This is the <b>Mean Squared Error</b>. Making this one number small is what "training" means.'),
  run(R`
ghante = [1, 2, 3, 4]
marks = [10, 20, 30, 40]

def error(w):
    total = 0
    for x, y in zip(ghante, marks):
        total += (w * x - y) ** 2
    return total / len(ghante)

for w in [0, 5, 9, 10, 12]:
    print(w, error(w))`),
  h('Gradient descent: neeche ki taraf chalna', 'Gradient descent: walking downhill'),
  p('Socho andhere mein pahaad par ho aur neeche jaana hai. Pair se dhalaan mehsoos karo aur neeche ki taraf chhota kadam lo. Dhalaan = <b>gradient</b>. Kadam ka size = <b>learning rate</b>. Is error ki dhalaan ka formula hai: average of ‹2 × (w·x − y) × x›. Ye formula calculus se aata hai, jo hum Module 4 mein khud nikaalenge.', 'Imagine you are on a hill in the dark and want to get down. Feel the slope with your foot and take a small step downhill. Slope = <b>gradient</b>. Step size = <b>learning rate</b>. The slope of this error is the average of ‹2 × (w·x − y) × x›. That formula comes from calculus, and we will work it out ourselves in Module 4.'),
  run(R`
ghante = [1, 2, 3, 4]
marks = [10, 20, 30, 40]

w = 0.0        # machine ko kuch nahi pata
lr = 0.01      # chhota kadam

for step in range(41):
    grad = 0
    for x, y in zip(ghante, marks):
        grad += 2 * (w * x - y) * x
    grad = grad / len(ghante)
    if step % 5 == 0:
        print(f"step {step:2}  w = {w:.3f}")
    w = w - lr * grad       # dhalaan ke ulta chalo

print(f"6 ghante padhoge to: {w * 6:.1f} marks")`),
  p('Humne kahin nahi likha ki jawab 10 hai. Machine ne data se nikaala. LLM bhi isi tareeke se train hote hain, bas wahan ek ‹w› ki jagah arabon hote hain.', 'We never told it the answer is 10. The machine worked it out from data. LLMs are trained in the same way, only with billions of ‹w›s in place of one.'),
  tip('Upar ‹lr = 0.2› karke chalao. Kadam itna bada ho jaata hai ki machine ghaati ke paar kood jaati hai aur w phat jaata hai. Learning rate chunna ML ka asli hunar hai.', 'Change ‹lr› to ‹0.2› above and run it. The step gets so big that the machine jumps over the valley and w explodes. Choosing the learning rate is a real ML skill.'),
  quiz(['Training mein asal mein kya hota hai?', 'What really happens during training?'], [['Error kam karne ke liye weights badle jaate hain', 'Weights are changed to reduce the error'], ['Programmer sahi rule type karta hai', 'The programmer types in the right rule'], ['Data ko dheere-dheere delete kiya jaata hai', 'The data is slowly deleted']], 0, ['Andaaza lagao, error naapo, weights thoda badlo, dohrao.', 'Guess, measure the error, change the weights a little, repeat.']),
  task({ q: ['‹train(xs, ys, lr, steps)› banao jo ‹w = 0› se shuru kare aur seekha hua ‹w› 2 decimal tak round karke return kare.', 'Write ‹train(xs, ys, lr, steps)› that starts from ‹w = 0› and returns the learned ‹w› rounded to 2 decimals.'], start: R`
def train(xs, ys, lr, steps):
    w = 0.0
    # yahan seekhna hai / learn here
    return round(w, 2)

print(train([1, 2, 3], [3, 6, 9], 0.05, 200))`, tests: [['train([1, 2, 3], [3, 6, 9], 0.05, 200)', '3.0'], ['train([1, 2], [-4, -8], 0.05, 300)', '-4.0'], ['train([1, 2, 3], [3, 6, 9], 0.01, 1)', '0.28']],
    hint: ['Upar wale code ka loop hi hai. ‹range(steps)› chalao, har baar grad nikaalo aur ‹w -= lr * grad›.', 'It is the loop from above. Run ‹range(steps)›, compute grad each time, then ‹w -= lr * grad›.'],
    sol: R`
def train(xs, ys, lr, steps):
    w = 0.0
    for step in range(steps):
        grad = 0
        for x, y in zip(xs, ys):
            grad += 2 * (w * x - y) * x
        grad = grad / len(xs)
        w = w - lr * grad
    return round(w, 2)

print(train([1, 2, 3], [3, 6, 9], 0.05, 200))` })
]},

{ id: 'mini-llm', t: ['Project: chhota language model', 'Project: a tiny language model'], m: 40,
  g: ['Sirf dictionary aur loop se agla word predict karne wala model.', 'A model that predicts the next word, using only a dictionary and a loop.'], b: [
  p('LLM ka asli kaam ek line mein: <b>ab tak ke text ko dekh kar agla token predict karo</b>, phir dohrao. Hum iska sabse chhota roop banayenge, jo sirf pichhla ek word dekhta hai. Ise <b>bigram model</b> kehte hain.', 'What an LLM does, in one line: <b>look at the text so far and predict the next token</b>, then repeat. We will build the smallest version, which looks at just one previous word. It is called a <b>bigram model</b>.'),
  h('Step 1: training, yaani ginna', 'Step 1: training, which here means counting'),
  p('Har word ke baad kaunsa word kitni baar aaya? Dictionary ke andar dictionary: ‹model["main"]["chai"] = 2›.', 'After each word, which word came next and how often? A dictionary inside a dictionary: ‹model["main"]["chai"] = 2›.'),
  run(R`
text = "main chai peeta hoon . main coffee peeta hoon . main chai banata hoon ."
words = text.split()

model = {}
for a, b in zip(words, words[1:]):     # har word aur uska agla
    if a not in model:
        model[a] = {}
    model[a][b] = model[a].get(b, 0) + 1

for word in model:
    print(word, "->", model[word])`),
  h('Step 2: ginti se probability', 'Step 2: from counts to probability'),
  p('"main" ke baad 2 baar chai aur 1 baar coffee aaya. To chai ki probability 2/3 yaani 67%. Bade LLM bhi har token ke liye aisi hi probability list dete hain.', 'After "main", chai came 2 times and coffee once. So the probability of chai is 2/3, or 67%. Large LLMs also produce a probability list like this for every token.'),
  run(R`
agla = {"chai": 2, "coffee": 1}
total = sum(agla.values())
for w, c in agla.items():
    print(f"{w}: {c / total:.0%}")`),
  h('Step 3: naya text likhna', 'Step 3: writing new text'),
  p('‹random.choices› zyada ginti wale word ko zyada baar chunta hai. Kai baar Run karo: har baar alag sentence aa sakta hai. ChatGPT ya Claude ka jawab bhi isi wajah se har baar thoda alag hota hai. ‹text› mein apne sentences bhi daalo.', '‹random.choices› picks words with higher counts more often. Run it several times: the sentence can change. This is also why answers from ChatGPT or Claude vary a little each time. Try adding your own sentences to ‹text›.'),
  run(R`
import random

text = """main chai peeta hoon . main coffee peeta hoon .
main chai banata hoon . main python seekhta hoon .
tum python seekhte ho . tum chai peete ho ."""
words = text.split()

model = {}
for a, b in zip(words, words[1:]):
    model.setdefault(a, {})
    model[a][b] = model[a].get(b, 0) + 1

def likho(word):
    line = [word]
    while word != "." and len(line) < 12:
        agla = model[word]
        word = random.choices(list(agla.keys()), weights=list(agla.values()))[0]
        line.append(word)
    return " ".join(line)

for i in range(4):
    print(likho("main"))`),
  h('Isme aur asli LLM mein fark', 'How a real LLM differs'),
  list(['Ye sirf <b>1 pichhla word</b> dekhta hai. LLM <b>attention</b> se hazaaron tokens ek saath dekhta hai.', 'This sees only <b>1 previous word</b>. An LLM uses <b>attention</b> to look at thousands of tokens at once.'], ['Ye ginta hai. LLM gradient descent se arabon weights seekhta hai, jo tumne pichhle lesson mein kiya.', 'This counts. An LLM learns billions of weights with gradient descent, which you did in the last lesson.'],
    ['Isne jo word nahi dekha, us par ruk jaata hai. LLM word ka <b>matlab</b> numbers (embedding) mein rakhta hai, isliye nayi baat bhi samjhta hai.', 'This fails on a word it has not seen. An LLM stores <b>meaning</b> as numbers (embeddings), so it can handle new sentences.']),
  quiz(['LLM ek baar mein kya predict karta hai?', 'What does an LLM predict at each step?'], [['Poora paragraph', 'A whole paragraph'], ['Google ka jawab', 'An answer from Google'], ['Agla ek token', 'One next token']], 2, ['Ek token, phir use text mein jod kar agla token, aur aise hi aage.', 'One token, then it is added to the text and the next one is predicted, and so on.']),
  task({ q: ['‹predict(text, word)› banao jo ‹text› mein ‹word› ke baad <b>sabse zyada baar</b> aane wala word de. Word kabhi na mile to ‹None›.', 'Write ‹predict(text, word)› that returns the word that <b>most often</b> follows ‹word› in ‹text›. Return ‹None› if it never appears.'], start: R`
def predict(text, word):
    pass

print(predict("ai seekho ai seekho ai banao", "ai"))`, tests: [['predict("ai seekho ai seekho ai banao", "ai")', "'seekho'"], ['predict("a b a c a c", "a")', "'c'"], ['predict("a b c", "z")', 'None']],
    hint: ['‹zip(words, words[1:])› par ghoomo, ‹a == word› ho to b ko gino. Ginti khaali ho to None.', 'Go over ‹zip(words, words[1:])›; when ‹a == word›, count b. If the count is empty return None.'],
    sol: R`
def predict(text, word):
    words = text.split()
    count = {}
    for a, b in zip(words, words[1:]):
        if a == word:
            count[b] = count.get(b, 0) + 1
    if not count:
        return None
    return max(count, key=count.get)

print(predict("ai seekho ai seekho ai banao", "ai"))` })
]}
];

const mod = {
  t: ["Logic aur Python basics", "Logic and Python basics"],
  d: ["Sochne ka tareeka, variables se functions tak, aur do chhote AI projects.", "How to think, variables to functions, and two small AI projects."],
  out: ["Khud logic likh paoge", "You can write your own logic"],
  lessons
};
export default mod;
