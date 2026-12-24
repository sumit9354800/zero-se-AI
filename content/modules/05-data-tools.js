// Module 5: Data tools
import { p, h, tip, list, rec, todo, quiz } from '../blocks';

const lessons = [
{ id: 'numpy', t: ['NumPy', 'NumPy'], m: 30, g: ['Loop likhna band. Poore array par ek saath kaam.', 'Stop writing loops. Work on whole arrays at once.'], b: [
  p('NumPy ka array ek hi type ke numbers ka tight dabba hai, aur uske andar ka kaam C mein hota hai. PyTorch ka tensor bhi lagbhag yehi hai, bas GPU par chalta hai aur gradient yaad rakhta hai.', 'A NumPy array is a tightly packed box of same-type numbers, and the work inside it runs in C. A PyTorch tensor is almost the same thing, except that it can run on a GPU and remembers gradients.'),
  rec('numpy1'),
  p('‹axis=0› matlab "rows ko daba do" (har column ka jawab), ‹axis=1› matlab "columns ko daba do" (har row ka jawab).', '‹axis=0› means "squash the rows" (one answer per column); ‹axis=1› means "squash the columns" (one answer per row).'),
  h('Kitna tez?', 'How much faster?'), rec('numpy2'),
  h('Broadcasting', 'Broadcasting'),
  p('Shape alag ho to NumPy chhote wale ko khud phaila deta hai, agar dimension 1 ho ya same ho. ‹(3, 1) + (1, 4)› = ‹(3, 4)›. Ye taaqat bhi hai aur chhupi galtiyon ki jad bhi, isliye ‹.shape› print karte raho.', 'When shapes differ NumPy stretches the smaller one, provided each dimension is equal or 1. ‹(3, 1) + (1, 4)› = ‹(3, 4)›. It is powerful and also a source of silent bugs, so keep printing ‹.shape›.'),
  todo(['‹pip install numpy› karke upar ke dono code chalao', 'Run ‹pip install numpy› and try both programs above'], ['Module 4 ka ‹matmul› ab ‹A @ B› se karo aur jawab milao', 'Redo ‹matmul› from Module 4 with ‹A @ B› and compare answers']),
  quiz(['‹X› ka shape (100, 5) hai. ‹X.mean(axis=0)› ka shape?', '‹X› has shape (100, 5). The shape of ‹X.mean(axis=0)›?'], ['(100,)', '(5,)', '(100, 5)', '()'], 1, ['100 rows dab gayi, 5 columns ke average bache.', 'The 100 rows are squashed, leaving 5 column averages.'])
]},
{ id: 'pandas', t: ['Pandas: data ki safaai', 'Pandas: cleaning data'], m: 30, g: ['Asli data ganda hota hai. ML ka zyadatar waqt yahin jaata hai.', 'Real data is messy. Much of ML work happens here.'], b: [
  p('Pandas = Python ke andar Excel. Table ko ‹DataFrame› kehte hain. Teen kaam sabse zyada: <b>gayab data bharna</b>, <b>naya column banana</b>, <b>groupby</b>.', 'Pandas is Excel inside Python. A table is a ‹DataFrame›. Three jobs come up most: <b>filling missing data</b>, <b>making a new column</b>, <b>groupby</b>.'),
  rec('pandas1'),
  h('Safaai ki checklist', 'A cleaning checklist'),
  list(['Gayab values: kitni, kahan, aur <b>kyun</b> gayab hain?', 'Missing values: how many, where, and <b>why</b>?'], ['Duplicate rows: ‹df.duplicated().sum()›', 'Duplicate rows: ‹df.duplicated().sum()›'], ['Ajeeb values: umar 250? price minus mein?', 'Odd values: age 250? a negative price?'], ['Same cheez, alag spelling: "Delhi", "delhi ", "New Delhi"', 'One thing, many spellings: "Delhi", "delhi ", "New Delhi"']),
  p('LLM ke liye bhi yehi: Internet ka text saaf karna, duplicate hatana aur kachra nikaalna, model ke size jitna hi zaroori hai.', 'LLMs are the same: cleaning web text, removing duplicates and dropping junk matter as much as model size.'),
  todo(['kaggle.com se Titanic dataset lo aur ‹pd.read_csv› se kholo', 'Get the Titanic dataset from kaggle.com and open it with ‹pd.read_csv›'], ['Pata karo: kis class ke log sabse zyada bache?', 'Find out: which class of passenger survived most?']),
  quiz(['Kamai ke column mein kuch gayab hai aur 2-3 crorepati hain. Kya bharoge?', 'An income column has gaps and 2 or 3 millionaires. What do you fill in?'], ['Mean', 'Median', '0'], 1, ['Mean crorepatiyon se bigad jaata hai, median nahi.', 'The mean is pulled up by the millionaires; the median is not.'])
]},
{ id: 'sql', t: ['SQL: database se baat', 'SQL: talking to a database'], m: 25, g: ['Har app ka data database mein hota hai. Chat history bhi.', 'Every app keeps its data in a database. Chat history too.'], b: [
  p('SQL mein tum batate ho <b>kya chahiye</b>, kaise laana hai ye database sochta hai. ‹SELECT kya FROM kahan WHERE shart›. Ye chat app ki history wali table hai:', 'In SQL you say <b>what you want</b>; the database works out how. ‹SELECT what FROM where WHERE condition›. Here is the history table of a chat app:'),
  rec('sql1'),
  tip('User ka text seedha query mein mat jodo. ‹?› lagao jaise upar. Warna koi ‹\'; DROP TABLE chat; --› likh kar data uda dega. Ise SQL injection kehte hain.', 'Never paste user text straight into a query. Use ‹?› as above. Otherwise someone types ‹\'; DROP TABLE chat; --› and deletes your data. This is SQL injection.'),
  h('Kaunsa database', 'Which database'),
  list(['<b>SQLite</b>: ek file, seekhne aur chhote app ke liye', '<b>SQLite</b>: one file, for learning and small apps'], ['<b>PostgreSQL</b>: asli app ke liye. ‹pgvector› extension se embeddings bhi rakhta hai', '<b>PostgreSQL</b>: for real apps. With the ‹pgvector› extension it stores embeddings too']),
  quiz(['"Har user ke kitne messages?" Kya lagega?', '"How many messages per user?" What do you need?'], ['ORDER BY', 'GROUP BY + COUNT', 'WHERE', 'DELETE'], 1, ['GROUP BY user ki dheri banata hai, COUNT har dheri ginta hai.', 'GROUP BY makes a pile per user, COUNT counts each pile.'])
]}
];

const mod = {
  t: ["Data tools", "Data tools"],
  d: ["NumPy, Pandas, SQL.", "NumPy, Pandas, SQL."],
  out: ["Gande data ko saaf karna", "Turn messy data clean"],
  lessons
};
export default mod;
