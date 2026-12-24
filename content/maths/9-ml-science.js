import { S, W, K, Q, U } from './blocks';

const lessons = [
{ id: 'ml-vectors', m: 20, t: ['Vector: AI ki bhasha', 'Vectors: the language of AI'], g: ['Har cheez numbers ki ek list.', 'Everything is a list of numbers.'],
  f: [['|\\vec a|=\\sqrt{a_1^2+a_2^2+\\dots}', 'Lambai', 'Length'], ['\\vec a\\cdot\\vec b=\\sum a_ib_i=|\\vec a||\\vec b|\\cos\\theta', 'Dot product', 'Dot product'], ['\\cos\\theta=\\frac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}', 'Kitne milte-julte', 'How similar']],
  s: [
  S(['Teer bhi, list bhi', 'An arrow and a list'], [['Tumhari pasand: [action 5, comedy 2]. Ye ek teer hai. Kisi film ka teer bhi banao. Teer ek hi taraf hon to film pasand aayegi. Teer ki nok pakad kar hilao.', 'Your taste: [action 5, comedy 2]. That is an arrow. Make one for a film too. If they point the same way, you will like it. Drag the tips.']], 'old:vec', {}),
  W(['$[3,4]\\cdot[2,1]$ aur angle', '$[3,4]\\cdot[2,1]$ and the angle'], [['3\\times2+4\\times1=10', 'Jodi-jodi guna, jodo', 'Multiply in pairs, add'], ['|a|=5,\\;|b|=\\sqrt5', '', ''], ['\\cos\\theta=\\frac{10}{5\\sqrt5}=0.894', '1 ke paas: kaafi milte hain', 'Close to 1: quite similar']], [['3*2+4*1', 10], ['round(10/(5*sqrt(5)),3)', 'round(0.894,3)']]),
  K(['Dot product ek nazar mein', 'The dot product at a glance'], [['Plus = ek taraf, 0 = 90°, minus = ulte. Unit vector (lambai 1) ho to dot = seedha cosine.', 'Plus = same way, 0 = 90°, minus = opposite. For unit vectors (length 1) the dot product is the cosine.']], [['[1,2]\\cdot[-2,1]=0', '90° par', 'At 90°']], [['1*(-2)+2*1', 0]]),
  Q(['$[2,0,1]\\cdot[3,5,4]=$ ?', '$[2,0,1]\\cdot[3,5,4]=$ ?'], 10, ['$6+0+4$.', '$6+0+4$.'], '2*3+0*5+1*4'),
  U(['ML', 'Search, recommendation, attention: sab dot product.', 'Search, recommendations, attention: all dot products.'])] },

{ id: 'ml-gradient', m: 25, t: ['Machine haath se train karo', 'Train a machine by hand'], g: ['Loss, gradient, kadam. Kaagaz par.', 'Loss, gradient, step. On paper.'],
  f: [['L=\\frac1n\\sum(\\hat y-y)^2', 'MSE', 'MSE'], ['\\frac{\\partial L}{\\partial w}=\\frac2n\\sum(\\hat y-y)x', '', ''], ['w\\leftarrow w-\\eta\\frac{\\partial L}{\\partial w}', '', '']],
  s: [
  S(['Teen sawaal', 'Three questions'], [['<b>1.</b> Abhi kitna galat? (loss) <b>2.</b> Kis taraf sudhaar? (gradient ka nishaan) <b>3.</b> Kitna bada kadam? ($\\eta$, learning rate). Bas yehi poori machine learning hai. Ball ko utaaro.', '<b>1.</b> How wrong now? (loss) <b>2.</b> Which way is better? (sign of the gradient) <b>3.</b> How big a step? ($\\eta$, the learning rate). That is all of machine learning. Roll the ball down.']], 'old:descent', {}),
  W(['Data (1,3), (2,6). Model $\\hat y=wx$, $w=1$, $\\eta=0.1$', 'Data (1,3), (2,6). Model $\\hat y=wx$, $w=1$, $\\eta=0.1$'], [['\\hat y=1,\\;2', 'Andaaza', 'Guesses'], ['\\hat y-y=-2,\\;-4', 'Galti', 'Errors'], ['L=\\frac{4+16}2=10', '', ''], ['\\frac{\\partial L}{\\partial w}=\\frac22[(-2)(1)+(-4)(2)]=-10', 'Minus: $w$ badhao', 'Minus: raise $w$'], ['w=1-0.1(-10)=2', 'Asli jawab 3 ke paas aa gaya', 'Closer to the true 3'], ['L=\\frac{1+4}2=2.5', 'Loss 10 se 2.5', 'The loss fell from 10 to 2.5']], [['((1-3)**2+(2-6)**2)/2', 10], ['(1-3)*1+(2-6)*2', -10], ['((2-3)**2+(4-6)**2)/2', 'Rational(5,2)']]),
  Q(['$w=5$, gradient $=4$, $\\eta=0.5$. Naya $w$?', '$w=5$, gradient $=4$, $\\eta=0.5$. The new $w$?'], 3, ['$5-2$.', '$5-2$.'], '5-4/2'),
  U(['Course', 'Ab Module 6 aur 7 kholo: ye maths wahan code ban jaati hai.', 'Now open Modules 6 and 7: this maths becomes code there.'])] },

{ id: 'ml-loss', m: 22, t: ['Sigmoid, softmax, cross-entropy', 'Sigmoid, softmax, cross-entropy'], g: ['Score ko chance banana, galti ki saza dena.', 'Turning scores into chances, and punishing mistakes.'],
  f: [['\\sigma(z)=\\frac1{1+e^{-z}}', 'Koi bhi number → 0 se 1', 'Any number → 0 to 1'], ["\\sigma'=\\sigma(1-\\sigma)", '', ''], ['p_i=\\frac{e^{z_i}}{\\sum_je^{z_j}}', 'Softmax', 'Softmax'], ['L=-\\sum y_i\\ln p_i', 'Cross-entropy', 'Cross-entropy'], ['H=-\\sum p_i\\log_2p_i', 'Entropy: kitni hairani', 'Entropy: how much surprise']],
  s: [
  S(['Sigmoid: S wala mod', 'Sigmoid: the S-bend'], [['Score kuch bhi ho sakta hai, chance 0 se 1. Sigmoid sab ko dabakar beech mein laata hai. 0 → 0.5 (pata nahi), bada plus → 1, bada minus → 0.', 'A score can be anything; a chance is 0 to 1. Sigmoid squeezes it in between. 0 → 0.5 (no idea), large plus → 1, large minus → 0.']], 'plot', { kind: 'sigmoid', k: 1 }),
  W(['Softmax: scores 2, 1, 0', 'Softmax: scores 2, 1, 0'], [['e^2=7.39,\\;e^1=2.72,\\;e^0=1', 'Sab plus ho gaye', 'All become positive'], ['7.39+2.72+1=11.11', 'Jod', 'Total'], ['0.67,\\;0.24,\\;0.09', 'Har ek ÷ jod', 'Each ÷ total']], [['round(exp(2)/(exp(2)+exp(1)+1),2)', 'round(0.67,2)'], ['round(1/(exp(2)+exp(1)+1),2)', 'round(0.09,2)']]),
  S(['$-\\ln p$: hairani ki saza', '$-\\ln p$: the price of surprise'], [['Sahi jawab ko 0.9 diya: saza 0.1. 0.5 diya: 0.69. 0.01 diya: <b>4.6</b>. Pakke bharose se galat hona sabse mehnga.', 'Gave the right answer 0.9: cost 0.1. Gave 0.5: 0.69. Gave 0.01: <b>4.6</b>. Being sure and wrong costs the most.']], 'plot', { kind: 'nll' }),
  W(['Entropy: seedha sikka aur jhootha sikka', 'Entropy: a fair coin and a loaded coin'], [['-2\\times\\tfrac12\\log_2\\tfrac12=1\\text{ bit}', 'Poori hairani', 'Full surprise'], ['p=1:\\;0\\text{ bit}', 'Pata hi tha, koi hairani nahi', 'You already knew; no surprise']], [['-2*Rational(1,2)*log(Rational(1,2),2)', 1]]),
  Q(['$\\sigma(0)=$ ?', '$\\sigma(0)=$ ?'], 0.5, ['$\\frac1{1+1}$.', '$\\frac1{1+1}$.'], 'Rational(1,2)'),
  U(['ML', 'LLM ke aakhir mein softmax, training mein cross-entropy.', 'An LLM ends in softmax and trains on cross-entropy.'])] },

{ id: 'physics', m: 25, t: ['Science ki maths', 'Maths for science'], g: ['Unit, raftaar, girti hui ball.', 'Units, speed, a falling ball.'],
  f: [['v=u+at', '', ''], ['s=ut+\\tfrac12at^2', '', ''], ['v^2=u^2+2as', '', ''], ['F=ma,\\;W=Fs,\\;KE=\\tfrac12mv^2,\\;PE=mgh', '', ''], ['V=IR,\\;P=VI', '', '']],
  s: [
  S(['Unit sach bolti hai', 'Units tell the truth'], [['Formula bhool gaye? <b>Unit dekho.</b> Speed km/h mein: km ko h se baanto. Dono taraf ki unit na mile to formula pakka galat.', 'Forgot a formula? <b>Look at the units.</b> Speed is in km/h: divide km by h. If units do not match on both sides, the formula is surely wrong.']]),
  K(['km/h ↔ m/s', 'km/h ↔ m/s'], [['km/h se m/s: $\\times\\frac5{18}$. Ulta: $\\times\\frac{18}5$. Yaad: 18 km/h = 5 m/s.', 'km/h to m/s: $\\times\\frac5{18}$. Back: $\\times\\frac{18}5$. Remember: 18 km/h = 5 m/s.']], [['72\\text{ km/h}=72\\times\\frac5{18}=20\\text{ m/s}', '', '']], [['72*Rational(5,18)', 20]]),
  S(['$s=ut+\\frac12at^2$ dikhta kaisa hai', 'What $s=ut+\\frac12at^2$ looks like'], [['$ut$ = agar raftaar na badalti. $\\frac12at^2$ = raftaar badhne se zyada. Raftaar-time graph ke neeche: ek rectangle aur ek triangle. Wahi area = doori! Sliders hilao.', '$ut$ = the distance if speed never changed. $\\frac12at^2$ = the extra from speeding up. Under the speed-time graph: a rectangle and a triangle. That area = distance! Move the sliders.']], 'motion', {}),
  W(['Ball chhat se giri, 3 s mein zameen. Chhat kitni unchi? ($g=10$)', 'A ball falls from a roof in 3 s. How high? ($g=10$)'], [['u=0,\\;a=10,\\;t=3', 'Jo pata hai likho', 'Write what you know'], ['s=0+\\frac12(10)(3)^2=45\\text{ m}', '', ''], ['v=0+10\\times3=30\\text{ m/s}', 'Zameen par raftaar', 'Speed at the ground']], [['Rational(1,2)*10*3**2', 45]]),
  W(['1000 kg gaadi, 0 se 20 m/s, 10 s mein. Force?', 'A 1000 kg car, 0 to 20 m/s in 10 s. Force?'], [['a=\\frac{20-0}{10}=2\\text{ m/s}^2', '', ''], ['F=1000\\times2=2000\\text{ N}', '', '']], [['1000*20/10', 2000]]),
  K(['Double speed = 4 guna takkar', 'Double the speed = 4 times the crash'], [['$\\frac12mv^2$ mein $v$ ka square hai. 60 ki jagah 120 par energy 4 guna, brake ki doori bhi 4 guna.', '$\\frac12mv^2$ has $v$ squared. At 120, compared with 60, the energy is 4 times, and so is the braking distance.']], [['\\left(\\frac{120}{60}\\right)^2=4', '', '']], [['(120/60)**2', 4]]),
  Q(['$u=5,\\;a=2,\\;t=4$. $v=$ ?', '$u=5,\\;a=2,\\;t=4$. $v=$ ?'], 13, ['$5+8$.', '$5+8$.'], '5+2*4'),
  U(['Code', 'Har game ka physics engine yahi formule chalata hai.', 'Every game physics engine runs these formulas.'])] }
];

const part = { t: ['ML aur science mein maths', 'Maths in ML and science'], d: ['Sab kuch ek saath kaam par. Yahan se seedha AI course.', 'Everything put to work. From here, straight to the AI course.'], lessons };
export default part;
