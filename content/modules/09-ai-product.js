// Module 9: Your own AI product
import { R, p, h, tip, list, bad, run, rec, fig, web, todo, quiz, task } from '../blocks';

const lessons = [
{ id: 'app-naksha', t: ['Naksha: AI app ke hisse', 'The map: parts of an AI app'], m: 20, g: ['ChatGPT jaisi app mein kya-kya hota hai, aur frontend mein kya use karein.', 'What is inside an app like ChatGPT, and what to use for the frontend.'], b: [
  p('Ek message ka poora safar dekho. Har dabba tum is module mein khud banaoge.', 'Follow one message all the way. You will build each box in this module.'),
  fig('chatflow'),
  h('Frontend mein kya use karein?', 'What should you use for the frontend?'),
  list(['<b>Seekhne ke liye</b>: seedha HTML + CSS + JavaScript. Neev yahi hai, agla lesson.', '<b>To learn</b>: plain HTML + CSS + JavaScript. This is the foundation, and the next lesson.'], ['<b>Asli app ke liye (meri salah)</b>: React + Vite + Tailwind CSS, backend Python (FastAPI). Python mein AI ka sab kuch hai.', '<b>For a real app (my advice)</b>: React + Vite + Tailwind CSS with a Python (FastAPI) backend. Python has everything for AI.'], ['<b>Website bhi chahiye, Google mein aana hai</b>: Next.js (React hi hai, server ke saath).', '<b>If you also need a public site that ranks on Google</b>: Next.js (still React, with a server).'], ['<b>Mobile app</b>: React Native, ya pehle website ko hi PWA bana do.', '<b>Mobile app</b>: React Native, or first turn the website into a PWA.'], ['<b>Sirf demo dikhana hai</b>: Gradio ya Streamlit, 10 line Python.', '<b>Just a demo</b>: Gradio or Streamlit, 10 lines of Python.']),
  h('Dimaag kahan se?', 'Where does the brain come from?'),
  list(['<b>Open model apne computer par</b> (Ollama): muft, private, chhota model', '<b>An open model on your computer</b> (Ollama): free, private, smaller model'], ['<b>API</b> (Claude, GPT, Gemini): sabse samajhdaar, har token ka paisa, key server par chhupao', '<b>An API</b> (Claude, GPT, Gemini): the smartest, pay per token, keep the key on the server'], ['<b>Apna fine-tuned model</b>: tumhara andaaz, tumhari zimmedari', '<b>Your own fine-tuned model</b>: your style, your responsibility']),
  tip('Seedhi baat: ChatGPT ya Claude jitna bada model akele, ghar par train nahi hota. Usme crores ka GPU lagta hai (Module 10 mein hisaab hai). Par wahi <b>dhaancha</b> chhote size mein tum bana chuke ho, aur open model ke upar poori product tum akele bana sakte ho.', 'Plainly: nobody trains a model the size of ChatGPT or Claude alone at home. It takes millions in GPUs (the sums are in Module 10). But you have already built the same <b>design</b> at a small size, and on top of an open model you can build the full product by yourself.'),
  quiz(['API key kahan rakhni chahiye?', 'Where should an API key live?'], [['React code mein', 'In the React code'], ['Server ke environment variable mein', 'In an environment variable on the server'], ['GitHub README mein', 'In the GitHub README']], 1, ['Browser ka code koi bhi khol kar padh sakta hai.', 'Anyone can open and read code in the browser.'])
]},
{ id: 'html-css-js', t: ['HTML, CSS, JavaScript', 'HTML, CSS, JavaScript'], m: 45, g: ['Dhaancha, sajaavat, aur harkat. Live likho, live dekho.', 'Structure, style and behaviour. Write live, see live.'], b: [
  p('<b>HTML</b> haddi hai (kya hai), <b>CSS</b> kapde (kaisa dikhe), <b>JavaScript</b> maanspeshi (kya kare). Code badlo, neeche turant dikhega:', '<b>HTML</b> is the skeleton (what there is), <b>CSS</b> the clothes (how it looks), <b>JavaScript</b> the muscle (what it does). Change the code and the result updates below:'),
  web(R`
<style>
  body  { font-family: system-ui; padding: 20px; }
  .card { border: 2px solid #222; border-radius: 12px; padding: 16px; max-width: 280px; }
  button { background: #ff4b26; color: #161213; border: 0; padding: 10px 16px; border-radius: 8px; font-weight: 700; }
</style>

<div class="card">
  <h3>Chai counter</h3>
  <p>Aaj <b id="n">0</b> cup</p>
  <button id="b">Ek aur</button>
</div>

<script>
  let cups = 0;                                   // state: yaad
  document.getElementById("b").onclick = () => {  // event: kuch hua
    cups = cups + 1;
    document.getElementById("n").textContent = cups;   // screen badlo
  };
</script>`),
  p('<b>State → screen</b>: poore frontend ka yehi raaz hai. Data badlo, screen use dikhaye.', '<b>State → screen</b>: that is the whole secret of frontend. Change the data; the screen shows it.'),
  h('Python se JavaScript: wahi logic', 'From Python to JavaScript: the same logic'),
  { k: 'langs', tabs: [['Python', R`nums = [1, 2, 3, 4]
def double(x):
    return x * 2
for x in nums:
    if x % 2 == 0:
        print(double(x))
user = {"naam": "Riya"}
print(f"Hi {user['naam']}")`], ['JavaScript', R`const nums = [1, 2, 3, 4];
function double(x) {
  return x * 2;
}
for (const x of nums) {
  if (x % 2 === 0) {
    console.log(double(x));
  }
}
const user = { naam: "Riya" };
console.log(` + '`Hi ${user.naam}`' + R`);`]] },
  h('Layout ke do auzaar', 'Two tools for layout'),
  list(['<b>Flexbox</b> ek line ke liye: ‹display:flex; gap:12px; justify-content:space-between›', '<b>Flexbox</b> for one line: ‹display:flex; gap:12px; justify-content:space-between›'], ['<b>Grid</b> khaanon ke liye: ‹display:grid; grid-template-columns:repeat(3,1fr)›', '<b>Grid</b> for boxes: ‹display:grid; grid-template-columns:repeat(3,1fr)›'], ['Phone ke liye: ‹@media (max-width:600px){ ... }›', 'For phones: ‹@media (max-width:600px){ ... }›']),
  todo(['Upar wale card mein ek "Ek kam" button jodo jo 0 se neeche na jaaye', 'Add a "one less" button to the card that never goes below 0'], ['Page ka rang aur font badlo', 'Change the colours and font of the page']),
  quiz(['User ka likha text screen par dikhana hai. Kya surakshit hai?', 'You must show text a user typed. Which is safe?'], ['innerHTML', 'textContent'], 1, ['‹innerHTML› user ke likhe ‹<img onerror=...>› jaise code ko chala dega. Ise XSS kehte hain. AI ka jawab bhi bahar ka text hai!', '‹innerHTML› would run code such as ‹<img onerror=...>› typed by a user. That is XSS. An AI answer is outside text too!'])
]},
{ id: 'chat-ui', t: ['Chat screen banao', 'Build the chat screen'], m: 45, g: ['ChatGPT jaisi screen, 50 line mein, bina kisi library.', 'A ChatGPT-like screen in 50 lines with no library.'], b: [
  p('Neeche chalti hui chat hai. Jawab abhi nakli hai, par <b>stream</b> asli andaaz mein hota hai. Dhyan do: message list hi state hai, aur aakhri message badhta jaata hai.', 'Below is a working chat. The reply is fake for now, but it <b>streams</b> as a real one would. Notice that the message list is the state, and the last message keeps growing.'),
  web(R`
<style>
  * { box-sizing: border-box; }
  body { font: 16px system-ui; margin: 0; height: 100vh; display: flex; flex-direction: column; background: #fff; color: #161213; }
  #list { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 10px; }
  .m { padding: 10px 14px; border-radius: 16px; max-width: 80%; white-space: pre-wrap; }
  .user { align-self: flex-end; background: #ff4b26; }
  .ai { align-self: flex-start; background: #f1ecec; }
  form { display: flex; gap: 8px; padding: 12px; border-top: 1px solid #ddd; }
  input { flex: 1; min-width: 0; padding: 12px; font-size: 16px; border: 1px solid #aaa; border-radius: 10px; }
  button { padding: 0 18px; border: 0; border-radius: 10px; background: #161213; color: #fff; font-weight: 700; }
</style>
<div id="list"></div>
<form><input placeholder="Kuch pucho" autocomplete="off"><button>Bhejo</button></form>
<script>
  const msgs = [];                       // yehi state hai
  const list = document.getElementById("list");
  const form = document.querySelector("form");
  const input = document.querySelector("input");

  function draw() {
    list.replaceChildren(...msgs.map(m => {
      const d = document.createElement("div");
      d.className = "m " + m.role;
      d.textContent = m.text || "...";   // textContent: surakshit
      return d;
    }));
    list.scrollTop = list.scrollHeight;
  }

  async function* model(sawaal) {        // baad mein yahan asli server aayega
    const jawab = "Tumne pucha: " + sawaal + ". Main abhi nakli hoon, par stream asli jaisa hai.";
    for (const w of jawab.split(" ")) {
      await new Promise(r => setTimeout(r, 80));
      yield w + " ";
    }
  }

  form.onsubmit = async e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    msgs.push({ role: "user", text }, { role: "ai", text: "" });
    const last = msgs[msgs.length - 1];
    draw();
    for await (const piece of model(text)) { last.text += piece; draw(); }
  };
  msgs.push({ role: "ai", text: "Namaste! Main Jarvis hoon." });
  draw();
</script>`),
  h('Achhi AI screen ki nishaniyan', 'Signs of a good AI screen'),
  list(['Pehla shabd jaldi dikhe: stream karo, ghoomta chakkar mat dikhao', 'Show the first word fast: stream, do not show a spinner'], ['"Roko" button hamesha', 'Always have a "Stop" button'], ['Galti par saaf message aur "dobara" button', 'On failure, a clear message and a "retry" button'], ['Khaali screen par 3-4 namoona sawaal', 'On an empty screen, 3 or 4 sample questions'], ['User upar scroll kare to zabardasti neeche mat khincho', 'If the user scrolls up, do not drag them back down']),
  todo(['Har message ke saath time dikhao', 'Show the time with each message'], ['"Nayi chat" button lagao jo ‹msgs› khaali kare', 'Add a "New chat" button that empties ‹msgs›']),
  quiz(['Streaming se kya milta hai?', 'What does streaming give you?'], [['Poora jawab jaldi khatam', 'The full answer finishes sooner'], ['User ko intezaar kam lagta hai', 'The wait feels shorter'], ['Model samajhdaar hota hai', 'A smarter model']], 1, ['Kul time wahi, par padhna turant shuru.', 'Total time is the same, but reading starts at once.'])
]},
{ id: 'react', t: ['React: bade app ka tareeka', 'React: the way to larger apps'], m: 45, g: ['State badlo, screen khud badlegi. Wahi chat, asli server ke saath.', 'Change state and the screen follows. The same chat, with a real server.'], b: [
  p('Pichhle lesson mein ‹draw()› hum khud bulaate the. React mein tum bas batate ho "is state par screen aisi dikhe", aur ‹setState› karte hi wo khud farq dhoondh kar badal deta hai. App <b>components</b> mein bantta hai: chhote, dobara use hone wale tukde.', 'In the last lesson we called ‹draw()› ourselves. In React you say "for this state the screen looks like this", and once you ‹setState› it finds and applies the difference. The app splits into <b>components</b>: small reusable pieces.'),
  rec('App'),
  h('Teen cheezein samjho', 'Three things to understand'),
  list(['‹useState›: yaad rakho aur badle to dobara draw karo', '‹useState›: remember, and redraw on change'], ['‹res.body.getReader()›: jawab tukdon mein padho, yehi streaming hai', '‹res.body.getReader()›: read the reply in pieces; this is streaming'], ['‹AbortController›: "Roko" button sach mein request kaat deta hai', '‹AbortController›: the "Stop" button really cancels the request']),
  bad(['msgs.push(naya)\nsetMsgs(msgs)', 'React ko lagta hai kuch badla nahi (list wahi hai). Nayi list do: ‹setMsgs([...msgs, naya])›.', 'React thinks nothing changed (it is the same list). Give a new one: ‹setMsgs([...msgs, naya])›.']),
  todo(['nodejs.org se Node.js install karo', 'Install Node.js from nodejs.org'], ['‹npm create vite@latest web -- --template react›', '‹npm create vite@latest web -- --template react›'], ['‹src/App.jsx› mein upar wala code daalo, ‹npm run dev› chalao', 'Put the code above in ‹src/App.jsx› and run ‹npm run dev›'], ['Backend agle lesson mein banega, tab tak "Error" dikhna sahi hai', 'The backend comes next; until then seeing "Error" is correct']),
  quiz(['Component kab dobara draw hota hai?', 'When does a component redraw?'], [['Har second', 'Every second'], ['State ya props badalne par', 'When its state or props change'], ['Page reload par hi', 'Only on page reload']], 1, ['Isliye state ko seedha badalna nahi, set karna hota hai.', 'That is why you set state and never modify it directly.'])
]},
{ id: 'backend', t: ['Backend + asli dimaag', 'Backend + a real brain'], m: 60, g: ['Python server, streaming, tools aur ek open model. Yahin Jarvis paida hota hai.', 'A Python server, streaming, tools and an open model. This is where Jarvis is born.'], b: [
  p('Ye poora chalne wala backend hai: chat history leta hai, model ko bhejta hai, model tool maange to chalata hai, aur jawab stream karta hai. Isme Module 8 ka agent loop pehchaano. (Maine ise ek nakli model server ke saath chala kar jaancha hai. Asli model tumhare computer par Ollama dega.)', 'This is a complete working backend: it takes the chat history, sends it to the model, runs a tool when the model asks, and streams the answer. Spot the agent loop from Module 8. (I tested it against a stand-in model server. The real model comes from Ollama on your computer.)'),
  rec('setup'), rec('server'), rec('tools'),
  h('Dhyan do', 'Notice'),
  list(['‹messages[-20:]›: context ki seema hoti hai, isliye purani baat kaatni padti hai', '‹messages[-20:]›: context is limited, so old messages must be cut'], ['‹for _ in range(5)›: agent hamesha ke liye nahi ghoomega', '‹for _ in range(5)›: the agent cannot loop forever'], ['Tool mein error aaye to app nahi girti, model ko bata diya jaata hai', 'If a tool fails the app does not crash; the model is told'], ['‹hisaab› mein ‹eval()› nahi hai. Model ka likha code seedha chalana sabse badi galti hai', '‹hisaab› has no ‹eval()›. Running model-written code directly is the worst mistake']),
  p('Model kaunsa? 8 GB RAM wale laptop par 4B ke aas-paas ka 4-bit model theek chalta hai. Naye models har mahine aate hain, isliye ollama.com/library dekh kar chuno aur ‹MODEL› badal do. Code wahi rahega. Tools chahiye to "tools" support wala model lo.', 'Which model? On an 8 GB laptop a 4-bit model of around 4B runs fine. New ones arrive each month, so check ollama.com/library and change ‹MODEL›. The code stays the same. If you need tools, pick a model marked "tools".'),
  todo(['Dono files banao, server chalao, pichhle lesson ka React app kholo', 'Create both files, start the server, open the React app from the last lesson'], ['Pucho: "45*12+3 kitna?" Dekho ‹hisaab› tool chala ya nahi', 'Ask "45*12+3 kitna?" and see whether the ‹hisaab› tool ran'], ['Apna ek tool jodo: jaise ‹paasa()› jo 1 se 6 de', 'Add a tool of your own, such as ‹paasa()› returning 1 to 6']),
  quiz(['Model ko pichhli baat kaise yaad rehti hai?', 'How does the model remember what was said?'], [['Model ke andar save hoti hai', 'It is saved inside the model'], ['Har baar poori history dobara bheji jaati hai', 'The whole history is sent again each time'], ['Cookies se', 'Through cookies']], 1, ['LLM ki apni koi yaad nahi. Isliye lambi chat mehngi hoti jaati hai.', 'An LLM has no memory of its own. That is why long chats get costlier.'])
]},
{ id: 'jarvis', t: ['Jarvis: awaaz aur yaaddaasht', 'Jarvis: voice and memory'], m: 45, g: ['Bolo, wo sune. Wo bole, tum suno. Aur kal ki baat aaj yaad rahe.', 'You speak and it listens. It speaks and you listen. And it remembers yesterday.'], b: [
  h('Kaan aur zubaan', 'Ears and a mouth'),
  p('Sabse aasaan shuruaat browser ki apni awaaz se: ‹suno()› bole hue ko text banata hai, ‹bolo()› text ko awaaz. Behtar chahiye to baad mein Whisper (sunna) aur Piper (bolna) jaise open models server par lagao.', 'The easiest start is the browser\'s own voice: ‹suno()› turns speech into text, ‹bolo()› turns text into speech. For better quality later, run open models such as Whisper (listening) and Piper (speaking) on your server.'),
  rec('voice'),
  h('Do tarah ki yaad', 'Two kinds of memory'),
  list(['<b>Chhoti yaad</b>: abhi ki chat, jo context mein jaati hai. Lambi ho jaaye to purane hisse ka <b>saaransh</b> banao.', '<b>Short memory</b>: the current chat in the context. When it gets long, <b>summarise</b> the old part.'], ['<b>Lambi yaad</b>: "Aman ko adrak wali chai pasand hai". Database mein rakho, aur sawaal ke hisaab se RAG se nikaalo.', '<b>Long memory</b>: "Aman likes ginger tea". Keep it in a database and fetch it with RAG when relevant.']),
  run(R`
yaad = []                                   # asli app mein database

def yaad_rakho(fact):
    if fact not in yaad:
        yaad.append(fact)

def dhoondho(sawaal, k=2):
    q = set(sawaal.lower().split())
    score = lambda f: len(q & set(f.lower().split()))
    return [f for f in sorted(yaad, key=score, reverse=True)[:k] if score(f) > 0]

yaad_rakho("Aman ko adrak wali chai pasand hai")
yaad_rakho("Aman ka exam 12 March ko hai")
yaad_rakho("Riya Aman ki behen hai")

sawaal = "mera exam kab hai"
prompt = "User ke baare mein pata hai: " + "; ".join(dhoondho(sawaal)) + "\nSawaal: " + sawaal
print(prompt)`),
  p('Dekho: "hai" jaise aam shabd ne faltu fact bhi khinch liya. RAG lesson wala STOP aur TF-IDF yahan lagao to theek ho jaayega.', 'Look: a common word like "hai" can drag in facts that do not matter. Bring in STOP and TF-IDF from the RAG lesson to fix it.'),
  h('Jarvis ke tools ke ideas', 'Tool ideas for Jarvis'),
  list(['Calendar padho aur event banao (pehle poocho)', 'Read the calendar and create events (ask first)'], ['Files dhoondho aur saaransh do', 'Find files and summarise them'], ['Smart bulb: Home Assistant ki API', 'Smart lights: the Home Assistant API'], ['Subah ki briefing: mausam + calendar + news', 'Morning briefing: weather + calendar + news']),
  quiz(['Jarvis ko 2 saal ki saari chats yaad rakhni hain. Kaise?', 'Jarvis must remember 2 years of chats. How?'], [['Sab har baar prompt mein bhejo', 'Send it all in every prompt'], ['Facts nikaal kar database, zaroorat par RAG', 'Extract facts into a database, RAG when needed'], ['Roz fine-tune karo', 'Fine-tune daily']], 1, ['Context mehngi aur seemit hai. Sirf kaam ka hissa lao.', 'Context is costly and limited. Fetch only what matters.'])
]},
{ id: 'deploy', t: ['Duniya ke saamne: deploy', 'Going live: deployment'], m: 35, g: ['Laptop se internet tak, bina hack hue aur bina bill phate.', 'From laptop to internet, without being hacked or getting a shocking bill.'], b: [
  h('Kahan kya chalega', 'What runs where'),
  list(['<b>Frontend</b>: Vercel, Netlify ya Cloudflare Pages (chhote project ke liye free plan)', '<b>Frontend</b>: Vercel, Netlify or Cloudflare Pages (free plans for small projects)'], ['<b>Backend</b>: Docker image banao, phir kisi bhi VPS, Render, Railway ya Fly.io par', '<b>Backend</b>: build a Docker image, then any VPS, Render, Railway or Fly.io'], ['<b>Model</b>: API lo, ya GPU server par vLLM. Ollama ek user ke liye badhiya hai, hazaaron ke liye vLLM', '<b>Model</b>: use an API, or vLLM on a GPU server. Ollama is great for one user; vLLM is for thousands']),
  rec('docker'),
  h('Suraksha ki checklist', 'Security checklist'),
  list(['Login lagao, aur har user ki sirf apni chats dikhao', 'Require login and show each user only their own chats'], ['<b>Rate limit</b>: ek user ek minute mein kitni baar', '<b>Rate limit</b>: how many requests per user per minute'], ['Keys sirf server par, HTTPS hamesha', 'Keys only on the server, HTTPS always'], ['Prompt injection maan kar chalo: model jo bhi bole, tools ki ijaazat tumhara code tay kare', 'Assume prompt injection: whatever the model says, your code decides what tools may do'], ['API par kharche ki seema (budget alert)', 'A spending cap on your API account']),
  h('Rate limiter khud likho', 'Write a rate limiter'),
  task({ q: ['‹allow(times, now, limit, window)›: ‹times› pichhli requests ke second hain. Agar pichhle ‹window› second mein (now − t < window) limit se kam requests hain to True.', '‹allow(times, now, limit, window)›: ‹times› are the seconds of past requests. True if there were fewer than limit in the last ‹window› seconds (now − t < window).'], start: R`
def allow(times, now, limit, window):
    pass

print(allow([1, 5, 58], 60, 2, 10))`, tests: [['allow([1, 5, 58], 60, 2, 10)', 'True'], ['allow([55, 58], 60, 2, 10)', 'False'], ['allow([], 0, 1, 60)', 'True'], ['allow([50], 60, 1, 10)', 'True']], hint: ['Haal ki requests gino: comprehension + len.', 'Count the recent ones: comprehension + len.'], sol: R`
def allow(times, now, limit, window):
    return len([t for t in times if now - t < window]) < limit

print(allow([1, 5, 58], 60, 2, 10))` }),
  h('Achha hai ya nahi: evals', 'Is it any good: evals'),
  p('"Mujhe achha laga" kaafi nahi. 50 asli sawaal aur unke sahi jawab ki list banao. Prompt, model ya code badalne par poori list chalao aur score dekho. Yehi aadat shauqiya ko professional se alag karti hai.', '"It feels good" is not enough. Keep 50 real questions with right answers. Whenever you change the prompt, model or code, run them all and look at the score. This habit separates hobbyists from professionals.'),
  quiz(['Prompt badla, ek sawaal ka jawab behtar hua. Deploy karein?', 'You changed the prompt and one answer improved. Deploy?'], [['Haan, turant', 'Yes, at once'], ['Pehle poora eval set chalao', 'First run the whole eval set']], 1, ['Ek sudhra, das bigad sakte hain.', 'One fixed, ten may have broken.'])
]}
];

const mod = {
  t: ["Apna AI product", "Your own AI product"],
  d: ["Frontend, React, backend, voice, memory, deploy.", "Frontend, React, backend, voice, memory, deployment."],
  out: ["Apna Jarvis, internet par", "Your own Jarvis, live"],
  lessons
};
export default mod;
