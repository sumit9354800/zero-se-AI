// Module 6: Machine learning
import { R, p, h, list, bad, run, rec, fig, quiz, task } from '../blocks';

const lessons = [
{ id: 'overfitting', t: ['Seekhna ya ratna?', 'Learning or memorising?'], m: 30, g: ['ML ki sabse badi galti pakadna: overfitting.', 'Catch the biggest mistake in ML: overfitting.'], b: [
  p('Jo bachcha guess paper rat le, wo usi paper mein 100 laayega aur naye paper mein fail. Model bhi yehi karta hai. Isliye data ko pehle hi teen hisson mein baanto: <b>train</b> (padhne ke liye), <b>validation</b> (settings chunne ke liye), <b>test</b> (aakhir mein ek baar).', 'A student who memorises the guess paper scores 100 on it and fails a new one. Models do the same. So split the data first: <b>train</b> (to learn), <b>validation</b> (to choose settings), <b>test</b> (once, at the end).'),
  p('Slider se model ki "taaqat" badhao. Train error girta hi jaata hai, par naye data ka error ek jagah ke baad badhne lagta hai. Wahi mod overfitting hai.', 'Raise the "power" of the model. Training error keeps falling, but after a point error on new data starts to rise. That turn is overfitting.'),
  fig('overfit'),
  h('Ilaaj', 'The cures'),
  list(['Zyada data: sabse asardaar', 'More data: the most effective'], ['Model chhota karo', 'A smaller model'], ['<b>Regularization</b>: bade weights par jurmana', '<b>Regularization</b>: a penalty on large weights'], ['<b>Early stopping</b>: validation error badhte hi ruko', '<b>Early stopping</b>: stop when validation error rises']),
  bad(['X = scaler.fit_transform(X)\nX_train, X_test = split(X)', 'Data leakage: scaler ne test data pehle hi dekh liya. Pehle baanto, phir sirf train par ‹fit› karo.', 'Data leakage: the scaler has already seen the test data. Split first, then ‹fit› on train only.']),
  quiz(['Train accuracy 99%, validation 62%. Kya ho raha hai?', 'Train accuracy 99%, validation 62%. What is going on?'], [['Underfitting', 'Underfitting'], ['Overfitting', 'Overfitting'], ['Sab badhiya', 'All good']], 1, ['Rat liya hai, samjha nahi.', 'It memorised without understanding.']),
  task({ q: ['‹split(data, ratio)›: pehla ratio hissa train aur baaki test do, tuple mein. ‹int()› se round neeche.', '‹split(data, ratio)›: return (train, test) where train is the first ratio of the data. Round down with ‹int()›.'], start: R`
def split(data, ratio):
    pass

print(split([1, 2, 3, 4, 5], 0.8))`, tests: [['split([1, 2, 3, 4, 5], 0.8)', '([1, 2, 3, 4], [5])'], ['split([1, 2, 3], 0.5)', '([1], [2, 3])']], hint: ['‹n = int(len(data) * ratio)›, phir slice. Asli kaam mein pehle shuffle bhi karna.', '‹n = int(len(data) * ratio)›, then slice. In real work shuffle first.'], sol: R`
def split(data, ratio):
    n = int(len(data) * ratio)
    return data[:n], data[n:]

print(split([1, 2, 3, 4, 5], 0.8))` })
]},
{ id: 'classification', t: ['Classification scratch se', 'Classification from scratch'], m: 35, g: ['Haan ya na? Spam ya nahi? Logistic regression khud banao.', 'Yes or no? Spam or not? Build logistic regression yourself.'], b: [
  p('Regression number batata hai, classification <b>kism</b>. Tareeka: pehle score nikaalo ‹z = w·x + b›, phir <b>sigmoid</b> se 0 se 1 ke beech laao. 0.5 se upar matlab "haan". Ye do option wala softmax hi hai.', 'Regression gives a number, classification a <b>kind</b>. First compute a score ‹z = w·x + b›, then squeeze it into 0 to 1 with a <b>sigmoid</b>. Above 0.5 means "yes". It is softmax with two options.'),
  run(R`
import math
def sigmoid(z):
    return 1 / (1 + math.exp(-z))

# [padhai ke ghante, neend ke ghante] -> pass (1) ya fail (0)
X = [[1, 4], [2, 5], [2, 8], [4, 5], [5, 7], [6, 6], [7, 8], [3, 4]]
Y = [0, 0, 0, 1, 1, 1, 1, 0]
w, b, lr = [0.0, 0.0], 0.0, 0.1

for epoch in range(2001):
    gw, gb, loss = [0, 0], 0, 0
    for x, y in zip(X, Y):
        p = sigmoid(w[0] * x[0] + w[1] * x[1] + b)
        loss -= math.log(p if y else 1 - p)
        err = p - y                      # chain rule ke baad bas itna bachta hai
        gw[0] += err * x[0]
        gw[1] += err * x[1]
        gb += err
    n = len(X)
    w = [w[0] - lr * gw[0] / n, w[1] - lr * gw[1] / n]
    b -= lr * gb / n
    if epoch % 500 == 0:
        print(epoch, "loss", round(loss / n, 3))

p = sigmoid(w[0] * 4.5 + w[1] * 6 + b)
print("4.5 ghante padhai, 6 neend: pass ka chance", round(p, 2))`),
  p('‹err = p - y› yaad rakho. Softmax + cross-entropy ka gradient bhi yehi hai: <b>jo kaha minus jo sach tha</b>. GPT bhi isi signal se seekhta hai.', 'Remember ‹err = p - y›. The gradient of softmax + cross-entropy is the same: <b>what you said minus what was true</b>. A GPT learns from this very signal.'),
  quiz(['Sigmoid(0) kitna?', 'What is sigmoid(0)?'], ['0', '0.5', '1'], 1, ['1 / (1 + 1) = 0.5: model ko koi andaaza nahi.', '1 / (1 + 1) = 0.5: the model has no idea.']),
  task({ q: ['‹predict(w, b, x)›: sigmoid 0.5 ya zyada ho to 1, warna 0. (Trick: sigmoid nikaale bina bhi ho sakta hai.)', '‹predict(w, b, x)›: 1 if the sigmoid is 0.5 or more, otherwise 0. (It can be done without computing the sigmoid.)'], start: R`
def predict(w, b, x):
    pass

print(predict([1, -1], 0, [3, 1]))`, tests: [['predict([1, -1], 0, [3, 1])', '1'], ['predict([1, -1], 0, [1, 3])', '0'], ['predict([2], -4, [2])', '1']], hint: ['Sigmoid(z) >= 0.5 tab hota hai jab z >= 0.', 'Sigmoid(z) >= 0.5 exactly when z >= 0.'], sol: R`
def predict(w, b, x):
    z = sum(a * c for a, c in zip(w, x)) + b
    return 1 if z >= 0 else 0

print(predict([1, -1], 0, [3, 1]))` })
]},
{ id: 'ml-models', t: ['Trees, neighbours, clusters', 'Trees, neighbours, clusters'], m: 30, g: ['Teen alag soch wale models, aur kab kaunsa.', 'Three models that think differently, and when to use each.'], b: [
  h('kNN: "tumhare padosi kaise hain?"', 'kNN: "who are your neighbours?"'),
  p('Koi training nahi. Naya point aaya to sabse paas ke k points dekho aur vote lo. RAG ki search bhi isi soch par hai.', 'No training. When a new point arrives, look at the k nearest and take a vote. The search in RAG is the same idea.'),
  run(R`
data = [([1, 1], "chai"), ([2, 1], "chai"), ([1, 2], "chai"),
        ([8, 8], "coffee"), ([9, 7], "coffee"), ([7, 9], "coffee")]

def knn(x, k=3):
    d = sorted(data, key=lambda r: sum((a - b) ** 2 for a, b in zip(r[0], x)))
    votes = [naam for _, naam in d[:k]]
    return max(set(votes), key=votes.count)

print(knn([2, 2]), knn([6, 7]))`),
  h('Decision tree aur random forest', 'Decision trees and random forests'),
  p('Tree haan/na ke sawaal poochta hai: "umar > 30?", "kamai > 5 lakh?". Ek tree rat leta hai, isliye sau tree alag-alag data par banao aur vote lo: <b>random forest</b>. <b>Gradient boosting</b> (XGBoost, LightGBM) mein har naya tree pichhle ki galti sudhaarta hai. Table wale data par ye aaj bhi deep learning ko takkar dete hain.', 'A tree asks yes/no questions: "age > 30?", "income > 500k?". One tree memorises, so grow a hundred on different samples and vote: a <b>random forest</b>. In <b>gradient boosting</b> (XGBoost, LightGBM) each new tree fixes the last one\'s errors. On tabular data these still rival deep learning.'),
  h('k-means: bina jawab ke seekhna', 'k-means: learning without answers'),
  p('Labels na hon to model khud group banata hai: center rakho, har point ko paas wale center do, center ko beech mein khiskao, dohrao.', 'With no labels, the model makes groups itself: place centres, give each point to the nearest, move each centre to its middle, repeat.'),
  run(R`
pts = [1, 2, 3, 20, 21, 25, 50, 52]
c = [1, 2, 3]
for step in range(6):
    groups = [[], [], []]
    for x in pts:
        i = min(range(3), key=lambda j: abs(x - c[j]))
        groups[i].append(x)
    c = [sum(g) / len(g) if g else c[i] for i, g in enumerate(groups)]
    print(step, groups)`),
  quiz(['Bank ke paas 40 columns ki table aur 20,000 rows hain. Pehle kya try karoge?', 'A bank has a table with 40 columns and 20,000 rows. What do you try first?'], ['GPT', ['Gradient boosting', 'Gradient boosting'], 'CNN'], 1, ['Table data par boosting tez, sasta aur aksar sabse achha hai.', 'On tables boosting is fast, cheap and often the best.']),
  task({ q: ['‹nearest(points, x)›: ‹points› (numbers) mein x ke sabse paas wala do. Barabar ho to pehla.', '‹nearest(points, x)›: the number in ‹points› closest to x. On a tie, the first.'], start: R`
def nearest(points, x):
    pass

print(nearest([1, 10, 20], 13))`, tests: [['nearest([1, 10, 20], 13)', '10'], ['nearest([5, 7], 6)', '5'], ['nearest([-3, 4], 0)', '-3']], hint: ['‹min(points, key=...)›', '‹min(points, key=...)›'], sol: R`
def nearest(points, x):
    return min(points, key=lambda p: abs(p - x))

print(nearest([1, 10, 20], 13))` })
]},
{ id: 'evaluation', t: ['Sahi naap aur scikit-learn', 'Honest metrics and scikit-learn'], m: 30, g: ['"99% accuracy" sun kar khush mat ho. Pehle poochho: kis par?', 'Do not cheer for "99% accuracy". First ask: on what?'], b: [
  p('1000 mein 10 mareez hain. Model sabko "theek" bol de to accuracy 99%, par ek bhi mareez nahi pakda. Isliye do sawaal: <b>Precision</b>: jinhe bimaar bola, unme se kitne sach mein? <b>Recall</b>: jo sach mein bimaar the, unme se kitne pakde?', 'Out of 1000 people 10 are ill. A model that says "healthy" to all has 99% accuracy and catches nobody. So ask two things: <b>Precision</b>: of those called ill, how many really were? <b>Recall</b>: of those truly ill, how many did we catch?'),
  run(R`
sach  = [1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
model = [1, 1, 0, 1, 0, 0, 0, 0, 0, 0]
tp = sum(1 for s, m in zip(sach, model) if s == 1 and m == 1)
fp = sum(1 for s, m in zip(sach, model) if s == 0 and m == 1)
fn = sum(1 for s, m in zip(sach, model) if s == 1 and m == 0)
precision = tp / (tp + fp)
recall = tp / (tp + fn)
f1 = 2 * precision * recall / (precision + recall)
print(f"precision {precision:.2f}  recall {recall:.2f}  F1 {f1:.2f}")`),
  p('Spam filter mein precision zaroori (zaroori mail spam mein na jaaye). Bimaari ki jaanch mein recall (koi chhoote nahi).', 'A spam filter needs precision (do not bin an important mail). Disease screening needs recall (miss nobody).'),
  h('scikit-learn: poora kaam 25 line mein', 'scikit-learn: the whole job in 25 lines'), rec('sk1'),
  p('Teen baatein dekho: test data aakhir tak chhupa raha, scaler pipeline ke andar hai (leakage nahi), aur models ko cross-validation se tola gaya. Test par 1.00 aaya, par sirf 45 examples hain, isliye asli duniya mein thoda kam maano.', 'Notice three things: test data stayed hidden until the end, the scaler is inside the pipeline (no leakage), and models were compared by cross-validation. The test score is 1.00, but on only 45 examples, so expect a bit less in the real world.'),
  quiz(['Credit card fraud pakadna hai, 10,000 mein 5. Kaunsa naap bekaar?', 'You must catch card fraud, 5 in 10,000. Which metric is useless?'], ['Recall', 'Accuracy', 'Precision'], 1, ['Sabko "theek" bol kar bhi 99.95% mil jaata hai.', 'Saying "fine" to everyone already scores 99.95%.']),
  task({ q: ['‹prec_rec(sach, model)›: (precision, recall) do, 2 decimal. Divide by 0 ho to 0.0.', '‹prec_rec(sach, model)›: return (precision, recall) to 2 decimals. Use 0.0 when dividing by 0.'], start: R`
def prec_rec(sach, model):
    pass

print(prec_rec([1, 1, 0], [1, 0, 0]))`, tests: [['prec_rec([1, 1, 0], [1, 0, 0])', '(1.0, 0.5)'], ['prec_rec([1, 0, 0], [1, 1, 1])', '(0.33, 1.0)'], ['prec_rec([1], [0])', '(0.0, 0.0)']], hint: ['tp, fp, fn gino, phir divide se pehle check karo.', 'Count tp, fp, fn, and check before dividing.'], sol: R`
def prec_rec(sach, model):
    tp = fp = fn = 0
    for s, m in zip(sach, model):
        if m == 1 and s == 1:
            tp += 1
        elif m == 1:
            fp += 1
        elif s == 1:
            fn += 1
    p = round(tp / (tp + fp), 2) if tp + fp else 0.0
    r = round(tp / (tp + fn), 2) if tp + fn else 0.0
    return p, r

print(prec_rec([1, 1, 0], [1, 0, 0]))` })
]}
];

const mod = {
  t: ["Machine learning", "Machine learning"],
  d: ["Overfitting, classification, trees, clusters, sahi naap.", "Overfitting, classification, trees, clusters, honest metrics."],
  out: ["Data se predict karna", "Predict from data"],
  lessons
};
export default mod;
