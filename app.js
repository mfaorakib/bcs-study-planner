{
// ---------- data ----------
const KEY = 'bcsPlanner.v1';
const LV = { weak: 'দুর্বল', mid: 'মাঝারি', good: 'ভালো' };
const ST = { todo: 'শুরু হয়নি', doing: 'চলছে', done: 'শেষ' };
const REV = [1, 3, 7, 21];
const APPVER = '১.৮';
const DAYS = ['শনি', 'রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহস্পতি'];
const MON = ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে'];
const PHASES = [['ভিত্তি', 1 / 3, 'গণিত, ইংরেজি গ্রামার ও বাংলা ব্যাকরণে জোর দিন'], ['পুরো সিলেবাস', 1 / 3, 'বাকি সব বিষয় শেষ করুন, সপ্তাহে ১টি টেস্ট'], ['রিভিশন', 1 / 6, 'সব টপিক দ্বিতীয়বার, সপ্তাহে ২টি টেস্ট'], ['ফাইনাল', 1 / 6, 'নতুন কিছু নয়, সপ্তাহে ৩-৪টি টেস্ট']];
const DEF = [
 ['বাংলা ভাষা ও সাহিত্য', 30, 22, 'ধ্বনি, বর্ণ ও ধ্বনি পরিবর্তন|সন্ধি|সমাস|কারক ও বিভক্তি|উপসর্গ ও প্রকৃতি-প্রত্যয়|শব্দের উৎস, সমার্থক ও বিপরীত শব্দ|বানান ও বাক্য শুদ্ধি, পরিভাষা|বাগধারা ও এক কথায় প্রকাশ|প্রাচীন যুগ: চর্যাপদ|মধ্যযুগের সাহিত্য|রবীন্দ্রনাথ ও নজরুল|আধুনিক যুগের অন্যান্য লেখক|মুক্তিযুদ্ধভিত্তিক সাহিত্য ও পত্রিকা'],
 ['ইংরেজি ভাষা ও সাহিত্য', 30, 20, 'Parts of Speech|Tense and Right Form of Verbs|Subject-Verb Agreement|Clauses and Phrases|Preposition and Phrasal Verbs|Voice, Narration and Transformation|Sentence Correction|Vocabulary: Synonym, Antonym, Spelling|Idioms and Phrases|Literary Periods|Shakespeare and Elizabethan Writers|Romantic and Victorian Writers|Modern Writers|Literary Terms and Quotations'],
 ['বাংলাদেশ বিষয়াবলি', 25, 17, 'প্রাচীন ও মধ্যযুগের বাংলা|ব্রিটিশ ও পাকিস্তান আমল|ভাষা আন্দোলন থেকে ১৯৭০|মুক্তিযুদ্ধ ১৯৭১|সংবিধান ও সংশোধনী|সরকার ব্যবস্থা ও প্রশাসন|অর্থনীতি, বাজেট ও অর্থনৈতিক সমীক্ষা|কৃষি ও শিল্প|জনসংখ্যা, জাতিগোষ্ঠী ও সংস্কৃতি|সাম্প্রতিক বাংলাদেশ'],
 ['আন্তর্জাতিক বিষয়াবলি', 25, 15, 'বিশ্ব ইতিহাস ও বিশ্বযুদ্ধ|জাতিসংঘ ও অঙ্গ সংস্থা|আঞ্চলিক ও অর্থনৈতিক সংগঠন|চুক্তি, সনদ ও সম্মেলন|ভূরাজনীতি ও নিরাপত্তা|বিশ্বের সীমান্ত, প্রণালি ও দ্বীপ|আন্তর্জাতিক পরিবেশ কূটনীতি|সাম্প্রতিক বিশ্ব'],
 ['গাণিতিক যুক্তি', 20, 15, 'বাস্তব সংখ্যা, ল.সা.গু ও গ.সা.গু|শতকরা, লাভ-ক্ষতি ও সুদকষা|অনুপাত ও সমানুপাত|বীজগাণিতিক সূত্র ও উৎপাদক|সমীকরণ ও অসমতা|সূচক ও লগারিদম|সমান্তর ও গুণোত্তর ধারা|রেখা, কোণ ও ত্রিভুজ|চতুর্ভুজ ও বৃত্ত|পরিমিতি|সেট|বিন্যাস, সমাবেশ ও সম্ভাবনা|পরিসংখ্যান'],
 ['মানসিক দক্ষতা', 15, 11, 'ভাষাগত যৌক্তিক বিচার|সংখ্যা ও বর্ণ সিরিজ|সাদৃশ্য ও বেমিল|কোডিং ও ডিকোডিং|দিক, ঘড়ি ও ক্যালেন্ডার|রক্তের সম্পর্ক|স্থানাঙ্ক সম্পর্ক ও চিত্র|যান্ত্রিক দক্ষতা'],
 ['কম্পিউটার ও আইসিটি', 15, 11, 'কম্পিউটারের ইতিহাস ও প্রকারভেদ|হার্ডওয়্যার, ইনপুট ও আউটপুট|মেমোরি ও স্টোরেজ|সংখ্যা পদ্ধতি ও লজিক গেট|অপারেটিং সিস্টেম ও সফটওয়্যার|ডেটাবেজ|নেটওয়ার্ক ও ইন্টারনেট|সাইবার নিরাপত্তা|মোবাইল প্রযুক্তি ও ই-কমার্স|ক্লাউড, এআই ও নতুন প্রযুক্তি'],
 ['সাধারণ বিজ্ঞান', 15, 10, 'পদার্থের অবস্থা ও পরমাণু|এসিড, ক্ষার, লবণ ও ধাতু|আলো, শব্দ ও তাপ|বিদ্যুৎ ও চুম্বক|আধুনিক পদার্থবিজ্ঞান|কোষ, টিস্যু ও জিনতত্ত্ব|উদ্ভিদ ও প্রাণিবিজ্ঞান|মানবদেহ, রোগ ও পুষ্টি|মহাকাশ ও জ্যোতির্বিজ্ঞান'],
 ['নৈতিকতা ও সুশাসন', 15, 8, 'মূল্যবোধ ও নৈতিকতার ধারণা|নৈতিকতার দার্শনিক ও মতবাদ|সুশাসনের ধারণা ও উপাদান|সুশাসন: জাতিসংঘ, ইউএনডিপি, বিশ্বব্যাংক|জাতীয় শুদ্ধাচার ও দুর্নীতি দমন'],
 ['ভূগোল ও দুর্যোগ ব্যবস্থাপনা', 10, 7, 'বাংলাদেশের ভূপ্রকৃতি ও অবস্থান|নদ-নদী ও জলবায়ু|বিশ্ব ভূগোল|প্রাকৃতিক সম্পদ|পরিবেশ ও জলবায়ু পরিবর্তন|দুর্যোগ ব্যবস্থাপনা']
];

// ---------- helpers ----------
const $ = id => document.getElementById(id);
const bn = x => String(x).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const add = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return ymd(d); };
const diff = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
const nice = s => { const d = pd(s); return `${bn(d.getDate())} ${MON[d.getMonth()]}`; };
const num = (x, k = 1) => bn(Math.round(x * 10 ** k) / 10 ** k);
const uid = () => Math.random().toString(36).slice(2, 9);
const today = () => ymd(new Date());
const dayIdx = s => ({ 6: 0, 0: 1, 1: 2, 2: 3, 3: 4, 4: 5, 5: -1 })[pd(s).getDay()];

// attach ready-made subtopics (and the few topics the syllabus adds) once per install
function seedInto(st) {
 const list = window.SEED || {};
 for (const sid in list) {
  if (!st.subjects.some(x => x.id === sid)) continue;
  for (const [name, names, isNew] of list[sid]) {
   let t = st.topics.find(x => x.sid === sid && x.name === name);
   if (!t && isNew) { t = { id: uid(), sid, name, status: 'todo', done: null, rev: 0 }; st.topics.push(t); }
   if (t && !(t.subs && t.subs.length)) t.subs = names.map(n => ({ id: uid(), name: n, done: t.status === 'done' }));
  }
 }
 st.seedV = 1;
}
function fresh() {
 const subjects = [], topics = [];
 DEF.forEach(([name, marks, target, t], i) => {
  const id = 's' + (i + 1);
  subjects.push({ id, name, marks, target, on: true, level: 'mid' });
  t.split('|').forEach(n => topics.push({ id: uid(), sid: id, name: n, status: 'todo', done: null, rev: 0 }));
 });
 return {
  v: 1, created: today(), onboarded: false, lastBackup: null,
  settings: { start: today(), months: 6, blocks: 4, minutes: 75, source: 'manual',
   times: ['৬:০০-৭:১৫', '৯:০০-১০:১৫', '১১:০০-১২:১৫', 'বিকাল ৫:০০', 'সন্ধ্যা ৬:৩০', 'রাত ৯:৩০'],
   weights: { weak: 1.8, mid: 1, good: .6 }, th: { mid: .5, good: .7 } },
  subjects, topics, tests: [], log: {}, draft: null
 };
}
function freshSeeded() {
 const st = fresh(); seedInto(st); return st;
}
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch { S = null; }
if (!S || S.v !== 1 || !Array.isArray(S.subjects)) S = freshSeeded();
else if (S.seedV !== 1) { seedInto(S); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } }

let saveOk = true;
function save() {
 try { localStorage.setItem(KEY, JSON.stringify(S)); saveOk = true; }
 catch { saveOk = false; toast('সেভ হয়নি: ফোনের জায়গা বা ব্রাউজারের সেটিং দেখুন'); }
}
let persisted = null;
async function askPersist() {
 try {
  if (!navigator.storage?.persist) return;
  persisted = await navigator.storage.persisted() || await navigator.storage.persist();
 } catch { }
}

// ---------- logic (same as the Excel sheet) ----------
function testPct(sid) {
 const sub = S.subjects.find(s => s.id === sid);
 const rows = S.tests.filter(t => t.scores[sid] && t.scores[sid].r !== '').sort((a, b) => a.date < b.date ? -1 : 1).slice(-3);
 if (!rows.length || !sub?.marks) return null;
 return rows.reduce((a, t) => a + net(t.scores[sid]), 0) / rows.length / sub.marks;
}
const net = x => (+x.r || 0) - (+x.w || 0) * .5;
function testLevel(sid) {
 const p = testPct(sid); if (p === null) return null;
 return p < S.settings.th.mid ? 'weak' : p < S.settings.th.good ? 'mid' : 'good';
}
const level = s => (S.settings.source === 'test' && testLevel(s.id)) || s.level;
const active = () => S.subjects.filter(s => s.on && s.name.trim());

function plan() {
 const N = S.settings.blocks * 6, act = active(), A = act.length;
 const w = act.map(s => (+s.marks || 0) * (S.settings.weights[level(s)] ?? 1));
 const W = w.reduce((a, b) => a + b, 0);
 const slots = {};
 if (!A || !W) return { slots, seq: [] };
 const min = A <= N ? 1 : 0, base = N - A * min;
 const q = w.map(x => base * x / W), fl = q.map(x => Math.floor(x + 1e-9));
 let left = base - fl.reduce((a, b) => a + b, 0);
 const order = q.map((x, i) => [x - fl[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
 const extra = new Set(order.slice(0, left).map(x => x[1]));
 act.forEach((s, i) => slots[s.id] = min + fl[i] + (extra.has(i) ? 1 : 0));
 // smooth weighted round robin: spreads each subject across the week
 const c = act.map(() => 0), seq = [];
 for (let k = 0; k < N; k++) {
  act.forEach((s, i) => c[i] += slots[s.id]);
  let m = 0; c.forEach((x, i) => { if (x > c[m]) m = i; });
  c[m] -= N; seq.push(act[m].id);
 }
 return { slots, seq };
}
const sub = id => S.subjects.find(s => s.id === id);
const pick = (seq, d, b) => { const o = S.over && S.over[d + ':' + b], x = o && sub(o); return x && x.on ? o : seq[d * S.settings.blocks + b]; };
const hasOver = () => S.over && Object.keys(S.over).some(k => { const [d, b] = k.split(':'); return +b < S.settings.blocks && sub(S.over[k])?.on; });
const nextTopic = sid => S.topics.find(t => t.sid === sid && t.status === 'doing') || S.topics.find(t => t.sid === sid && t.status === 'todo');
const due = t => t.status === 'done' && t.done && t.rev < 4 ? add(t.done, REV[t.rev]) : null;
const dueToday = () => S.topics.filter(t => { const d = due(t); return d && d <= today(); }).sort((a, b) => due(a) < due(b) ? -1 : 1);
const frac = t => t.subs && t.subs.length ? t.subs.filter(x => x.done).length / t.subs.length : (t.status === 'done' ? 1 : 0);
function progress(sid) {
 const ts = S.topics.filter(t => !sid || t.sid === sid);
 return ts.length ? ts.reduce((a, t) => a + frac(t), 0) / ts.length : 0;
}
function sync(t) {
 if (!t.subs || !t.subs.length) return;
 const n = t.subs.filter(x => x.done).length;
 if (n === t.subs.length) { if (t.status !== 'done') { t.status = 'done'; t.done = today(); t.rev = 0; } }
 else if (t.status === 'done') { t.status = 'doing'; t.done = null; t.rev = 0; }
 else t.status = n ? 'doing' : 'todo';
}
const subLine = t => { if (!t || !t.subs || !t.subs.length) return ''; const n = t.subs.filter(x => x.done).length, f = t.subs.find(x => !x.done); return f ? ` · এখন: ${esc(f.name)} (${bn(n)}/${bn(t.subs.length)})` : ''; };
function streak() {
 let d = today(), n = 0;
 const act = x => (S.log[x] || []).length || S.tests.some(t => t.date === x);
 if (!act(d)) d = add(d, -1);
 for (let i = 0; i < 400; i++, d = add(d, -1)) {
  if (act(d)) n++; else if (dayIdx(d) !== -1) break;
 }
 return n;
}
function phase() {
 const st = S.settings.start, end = new Date(pd(st)); end.setMonth(end.getMonth() + (+S.settings.months || 6));
 const total = diff(st, ymd(end)), gone = diff(st, today());
 if (gone < 0) return `প্ল্যান শুরু ${nice(st)}`;
 if (gone >= total) return 'প্ল্যানের সময় শেষ, শুধু রিভিশন আর টেস্ট';
 let acc = 0;
 for (const [n, f, tip] of PHASES) { acc += f; if (gone < total * acc) return `${n} ধাপ · দিন ${bn(gone + 1)}/${bn(total)} · ${tip}`; }
 return '';
}
const total = t => S.subjects.reduce((a, s) => a + (t.scores[s.id] ? net(t.scores[s.id]) : 0), 0);
const target = () => active().reduce((a, s) => a + (+s.target || 0), 0);

// ---------- views ----------
const tag = l => `<span class="tag ${l}">${LV[l]}</span>`;
function header(v) {
 const d = today(), di = dayIdx(d), done = (S.log[d] || []).length;
 const titles = { setup: 'শুরু করুন', today: 'আজকের পড়া', routine: 'সাপ্তাহিক রুটিন', subjects: 'বিষয় ও লেভেল', syllabus: 'সিলেবাস ও রিভিশন', tests: 'মডেল টেস্ট' };
 $('hd').innerHTML = `<div class="hrow">${v === 'today' || v === 'setup' ? '' : '<button class="back" data-back aria-label="পেছনে যান"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>'}<h1>${titles[v]}</h1></div><p>${v === 'setup' ? 'এক মিনিটে আপনার রুটিন তৈরি' : esc(phase())}</p>` + (v === 'today' ? `<div class="stats">
  <div><b>${di < 0 ? 'টেস্ট' : bn(done) + '/' + bn(S.settings.blocks)}</b><span>${di < 0 ? 'আজ শুক্রবার' : 'আজ ব্লক শেষ'}</span></div>
  <div><b>${bn(streak())} দিন</b><span>টানা পড়া</span></div>
  <div><b>${bn(Math.round(progress() * 100))}%</b><span>সিলেবাস শেষ</span></div></div>` : '');
}
let installEvt = null;
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (cur() === 'today' || cur() === 'setup') render(true); });
addEventListener('appinstalled', () => { installEvt = null; toast('অ্যাপ ইনস্টল হয়েছে, হোম স্ক্রিন থেকে খুলুন'); render(true); });
const UA = navigator.userAgent, inApp = /FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\/|MicroMessenger|Snapchat|TikTok/i.test(UA);
const iosSafari = isIOS && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(UA) && !inApp;
let alreadyInstalled = false;
navigator.getInstalledRelatedApps?.().then(r => { if (r && r.length) { alreadyInstalled = true; render(true); } }).catch(() => {});
function installCard() {
 if (standalone() || S.hideInstall) return '';
 const hdr = t => `<h3>📲 ${t}</h3>`, later = `<button data-a="noinst">পরে</button>`;
 if (alreadyInstalled) return `<div class="card banner">${hdr('অ্যাপ ইনস্টল করা আছে')}<p class="mute">হোম স্ক্রিনের বা অ্যাপ তালিকার ‘বিসিএস প্ল্যানার’ আইকন থেকে খুললে আপনার আগের সব ডেটা সেখানেই পাবেন।</p><button data-a="noinst">বুঝেছি</button></div>`;
 if (inApp) return `<div class="card banner inst">${hdr('আগে সাধারণ ব্রাউজারে খুলুন')}<p>এই অ্যাপের ভেতরের ব্রাউজারে ইনস্টল হবে না। ওপরের বা নিচের <b>⋮</b> বা <b>···</b> মেনু চেপে <b>‘Chrome-এ খুলুন’</b> (আইফোনে ‘Safari-তে খুলুন’) বাছুন। অথবা লিংকটি কপি করে নিজের ব্রাউজারে দিন।</p><div class="row"><button class="pri" data-a="copylink">লিংক কপি করুন</button>${later}</div></div>`;
 if (installEvt) return `<div class="card banner inst">${hdr('ফোনে অ্যাপ হিসেবে ইনস্টল করুন')}<p>এক চাপে হোম স্ক্রিনে আইকন বসবে। ব্রাউজার ছাড়াই খুলবে, ইন্টারনেট ছাড়াও চলবে, কোনো প্লে স্টোর লাগবে না।</p><div class="row"><button class="pri big" data-a="install">এখনই ইনস্টল করুন</button></div><div class="row" style="margin-top:6px">${later}</div></div>`;
 if (isIOS && !iosSafari) return `<div class="card banner inst">${hdr('আইফোনে Safari-তে খুলুন')}<p>আইফোনে শুধু <b>Safari</b> থেকে ইনস্টল করা যায়। লিংকটি কপি করে Safari-তে খুলুন।</p><div class="row"><button class="pri" data-a="copylink">লিংক কপি করুন</button>${later}</div></div>`;
 if (isIOS) return `<div class="card banner inst">${hdr('আইফোনে ইনস্টল করুন')}<ol class="steps"><li>নিচের মেনুর <b>শেয়ার</b> বোতাম চাপুন (বাক্স থেকে ওপরে তীর)</li><li>নিচে নামিয়ে <b>‘Add to Home Screen’</b> (হোম স্ক্রিনে যোগ করুন) চাপুন</li><li>ডানে ওপরে <b>‘Add’</b> চাপুন</li><li>এরপর <b>হোম স্ক্রিনের আইকন</b> থেকে খুলে সেটআপ করুন</li></ol>${later}</div>`;
 return `<div class="card banner inst">${hdr('ফোনে অ্যাপ হিসেবে ইনস্টল করুন')}<ol class="steps"><li>Chrome-এর ওপরের ডানের <b>⋮</b> মেনু চাপুন</li><li><b>‘Install app’</b> বা <b>‘Add to Home screen’</b> চাপুন</li><li>‘Install’ চাপুন। হোম স্ক্রিনে আইকন বসবে</li></ol>${later}</div>`;
}
const BK_DAYS = 3;
function backupCard() {
 const used = S.tests.length || S.topics.some(t => t.status !== 'todo'); if (!used) return '';
 const age = S.lastBackup ? diff(S.lastBackup, today()) : null;
 if (age !== null && age < BK_DAYS) return `<div class="card bkok"><div class="grow"><b>✓ ব্যাকআপ নেওয়া আছে</b><div class="mute">${age === 0 ? 'আজই' : bn(age) + ' দিন আগে'} সেভ করা হয়েছে</div></div><button data-a="share">আবার সেভ</button></div>`;
 return `<div class="card banner bkbig"><h3>⚠ আপনার ডেটা ব্যাকআপ করুন</h3><p>${S.lastBackup ? `শেষ ব্যাকআপ ${bn(age)} দিন আগে।` : 'এখনো ব্যাকআপ নেওয়া হয়নি।'} একটি চাপ দিলেই ফাইল তৈরি হবে, সেটি <b>হোয়াটসঅ্যাপ বা গুগল ড্রাইভে</b> পাঠিয়ে রাখুন।</p><p class="mute">অ্যাপ মুছে আবার ইনস্টল করলে বা ফোন বদলালে ‘বিষয়’ ট্যাবে ‘ব্যাকআপ থেকে ফেরত আনুন’ চেপে ওই ফাইল বাছুন, আগের সব ডেটা ফিরে আসবে।</p><button class="pri big" data-a="share">এক চাপে ব্যাকআপ সেভ করুন</button></div>`;
}
function banners() { return installCard() + backupCard(); }
function vToday() {
 const d = today(), di = dayIdx(d), { seq } = plan(), B = S.settings.blocks, log = S.log[d] || [];
 let h = banners();
 if (di < 0) {
  h += `<div class="card"><h3>আজ শুক্রবার: মডেল টেস্টের দিন</h3><p class="mute">২ ঘণ্টা সময় ধরে টেস্ট দিন, তারপর ভুলগুলো খাতায় লিখুন। বিকাল থেকে বিশ্রাম।</p><a class="btn pri" href="#tests" style="display:inline-flex;align-items:center;text-decoration:none;background:var(--pri);color:var(--pri-ink)">টেস্টের নম্বর লিখুন</a></div>`;
 } else {
  h += `<h2>${DAYS[di]}বারের ব্লক</h2>`;
  if (!seq.length) h += `<div class="card empty">কোনো বিষয় চালু নেই। ‘বিষয়’ ট্যাবে চালু করুন।</div>`;
  for (let b = 0; b < B && seq.length; b++) {
   const s = sub(pick(seq, di, b)), t = nextTopic(s.id), ok = log.includes(b);
   h += `<div class="card block ${ok ? 'done' : ''}"><div class="t">ব্লক ${bn(b + 1)}<br>${esc(S.settings.times[b])}</div>
   <div><h3>${esc(s.name)}</h3><div class="mute">${tag(level(s))} ${t ? 'পরের টপিক: ' + esc(t.name) + subLine(t) : 'সব টপিক শেষ, রিভিশন করুন'} ${ok ? '' : `<button class="lnk" data-a="pick" data-d="${di}" data-b="${b}">বিষয় বদলান</button>`}</div>
   </div>
   <button class="${ok ? 'ok' : 'pri'}" data-a="blk" data-b="${b}" data-sid="${s.id}" aria-pressed="${ok}">${ok ? 'হয়েছে' : 'শেষ'}</button></div>`;
  }
 }
 if (di >= 0 && seq.length && log.filter(i => i < B).length >= B) h += `<div class="card banner"><h3>আজকের সব ব্লক শেষ</h3><p class="mute" style="margin:4px 0 0">রাতে আজকের পড়া থেকে ৫০টি MCQ দিন আর ভুলগুলো খাতায় লিখুন।</p></div>`;
 const due = dueToday();
 h += `<h2>আজ রিভিশন (${bn(due.length)})</h2>`;
 h += due.length ? `<div class="card">${due.map(t => `<div class="topic"><div><b>${esc(t.name)}</b><div class="mute">${esc(sub(t.sid)?.name)} · রিভিশন ${bn(t.rev + 1)}/৪</div></div><button class="ok" data-a="rev" data-id="${t.id}">রিভিশন হলো</button></div>`).join('')}</div>`
  : `<div class="card empty">আজ কোনো রিভিশন বাকি নেই। টপিক শেষ করলে ১, ৩, ৭ ও ২১ দিন পর এখানে আসবে।</div>`;
 h += `<p class="mute">রাত: আজকের পড়া থেকে ৫০টি MCQ দিন, ভুলগুলো খাতায় লিখুন।</p>`;
 return h;
}
function vSetup() {
 const st = S.settings;
 return installCard() + `<div class="card banner"><h3>আগে ব্যাকআপ নিয়েছিলেন?</h3><p class="mute">রিইনস্টল বা নতুন ফোনে এসে থাকলে ব্যাকআপ ফাইলটি দিন, আগের সব ডেটা ফিরে আসবে।</p><button class="pri" data-a="imp">ব্যাকআপ ফাইল থেকে ফেরত আনুন</button></div>
 <p class="mute">নতুন হলে নিচে প্রতিটি বিষয়ে নিজের অবস্থা বাছুন। দুর্বল বিষয়ে রুটিনে বেশি সময় আসবে। সব পরে যেকোনো সময় বদলানো যাবে।</p>
 ${S.subjects.filter(s => s.on).map(s => `<div class="card"><h3>${esc(s.name)}</h3><div class="seg" role="group" aria-label="লেভেল" style="margin-top:8px">${Object.keys(LV).map(l => `<button data-a="lv" data-id="${s.id}" data-l="${l}" class="${s.level === l ? 'on' : ''}" aria-pressed="${s.level === l}">${LV[l]}</button>`).join('')}</div></div>`).join('')}
 <div class="card"><label for="sb">দিনে কয়টি ব্লক পড়বেন (প্রতি ব্লক ${bn(st.minutes)} মিনিট)</label><select id="sb" data-f="blocks">${[2, 3, 4, 5, 6].map(n => `<option value="${n}" ${n == st.blocks ? 'selected' : ''}>${bn(n)}</option>`).join('')}</select></div>
 <button class="pri" data-a="finish" style="width:100%">রুটিন বানান</button>`;
}
function vRoutine() {
 const { seq } = plan(), B = S.settings.blocks, m = S.settings.minutes, cnt = {};
 let h = `<p class="mute">যেকোনো ব্লকে চাপ দিয়ে নিজের সুবিধামতো বিষয় বসান। লেভেল বদলালে বাকি ব্লক নিজে থেকে সাজবে। সপ্তাহে মোট ${num(B * 6 * m / 60)} ঘণ্টা।</p>`;
 if (!seq.length) return h + `<div class="card empty">কোনো বিষয় চালু নেই।</div>`;
 h += DAYS.map((d, i) => `<div class="card day ${dayIdx(today()) === i ? 'banner' : ''}"><h3>${d}</h3><div>${Array.from({ length: B }, (_, b) => { const id = pick(seq, i, b), s = sub(id), mine = S.over && S.over[i + ':' + b] === id; cnt[id] = (cnt[id] || 0) + 1; return `<button class="slot" data-a="pick" data-d="${i}" data-b="${b}"><span class="grow">${esc(s.name)} ${level(s) === 'weak' ? tag('weak') : ''}${mine ? ' <span class="tag good">আমার বাছাই</span>' : ''}</span><span class="mute">${esc(S.settings.times[b])}</span><span class="mute">›</span></button>`; }).join('')}</div></div>`).join('');
 h += `<div class="card day"><h3>শুক্র</h3><p class="mute" style="margin:6px 0 0">মডেল টেস্ট, ভুল বিশ্লেষণ, বিশ্রাম</p></div>`;
 if (hasOver()) h += `<button data-a="resetover" style="width:100%;margin-bottom:10px">আমার বাছাই মুছে অটো রুটিনে ফিরুন</button>`;
 const mx = Math.max(1, ...Object.values(cnt));
 h += `<h2>কোন বিষয়ে কত ব্লক</h2><div class="card">${active().map(s => `<div class="row" style="margin:6px 0"><span class="grow">${esc(s.name)} ${tag(level(s))}</span><b>${bn(cnt[s.id] || 0)} ব্লক</b></div><div class="bar"><i style="width:${(cnt[s.id] || 0) / mx * 100}%"></i></div>`).join('')}</div>`;
 h += `<details class="card" data-sid="tm" ${openSub.has('tm') ? 'open' : ''}><summary><h3 class="grow">ব্লকের সময় বদলান</h3><span class="mute">খুলুন</span></summary>${Array.from({ length: B }, (_, b) => `<label for="tm${b}" style="margin-top:10px">ব্লক ${bn(b + 1)}</label><input id="tm${b}" data-f="time" data-b="${b}" value="${esc(S.settings.times[b])}">`).join('')}</details>`;
 return h;
}
function vSubjects() {
 const { slots } = plan(), st = S.settings;
 const settings = `<details class="card" data-sid="set" ${openSub.has('set') ? 'open' : ''}><summary><h3 class="grow">সময় ও অন্যান্য সেটিং</h3><span class="mute">খুলুন</span></summary><div class="grid2" style="margin-top:10px">
  <div><label for="sb">দিনে কয়টি ব্লক</label><select id="sb" data-f="blocks">${[2, 3, 4, 5, 6].map(n => `<option value="${n}" ${n == st.blocks ? 'selected' : ''}>${bn(n)}</option>`).join('')}</select></div>
  <div><label for="sm">এক ব্লক কত মিনিট</label><input id="sm" type="number" inputmode="numeric" min="20" max="180" data-f="minutes" value="${st.minutes}"></div>
  <div><label for="ss">প্ল্যান শুরুর তারিখ</label><input id="ss" type="date" data-f="start" value="${st.start}"></div>
  <div><label for="so">কত মাসের প্ল্যান</label><input id="so" type="number" inputmode="numeric" min="1" max="24" data-f="months" value="${st.months}"></div></div>
  <label for="src" style="margin-top:10px">লেভেল কোথা থেকে নেবে</label><select id="src" data-f="source"><option value="manual" ${st.source === 'manual' ? 'selected' : ''}>আমি নিজে বাছব</option><option value="test" ${st.source === 'test' ? 'selected' : ''}>মডেল টেস্টের নম্বর দেখে</option></select>
  <p class="mute" style="margin:6px 0 0">টেস্ট থেকে নিলে শেষ ৩ টেস্টের গড় ${bn(st.th.mid * 100)}%-এর কম হলে দুর্বল, ${bn(st.th.good * 100)}% বা বেশি হলে ভালো। যে বিষয়ে টেস্ট নেই, সেখানে আপনার বাছাই থাকবে।</p></details>`;
 let h = `<div class="row" style="margin-bottom:10px"><h2 class="grow" style="margin:0">বিষয়</h2><button class="pri" data-a="addsub">+ নতুন বিষয়</button></div>`;
 h += S.subjects.map(s => {
  const p = testPct(s.id), auto = st.source === 'test' && testLevel(s.id);
  return `<div class="card" style="${s.on ? '' : 'opacity:.6'}"><div class="row"><h3 class="grow">${esc(s.name || 'নতুন বিষয়')}</h3><button data-a="on" data-id="${s.id}" aria-pressed="${s.on}" style="min-height:36px;font-size:14px">${s.on ? 'পড়ছি' : 'বাদ'}</button></div>
  <div class="mute">${bn(s.marks)} নম্বর · টার্গেট ${bn(s.target)} · সপ্তাহে ${bn(slots[s.id] || 0)} ব্লক${p !== null ? ` · টেস্টে গড় ${bn(Math.round(p * 100))}%` : ''}</div>
  ${s.on ? `<div class="seg" role="group" aria-label="লেভেল" style="margin-top:10px">${Object.keys(LV).map(l => `<button data-a="lv" data-id="${s.id}" data-l="${l}" class="${level(s) === l ? 'on' : ''}" aria-pressed="${level(s) === l}">${LV[l]}</button>`).join('')}</div>${auto ? '<p class="mute" style="margin:6px 0 0">এখন টেস্টের নম্বর দেখে লেভেল ঠিক হচ্ছে</p>' : ''}` : ''}
  <details style="margin-top:8px" data-sid="e${s.id}" ${openSub.has('e' + s.id) ? 'open' : ''}><summary class="mute" style="cursor:pointer;min-height:32px">নাম ও নম্বর বদলান</summary><div class="grid2" style="margin-top:8px">
   <div style="grid-column:1/-1"><label for="n${s.id}">নাম</label><input id="n${s.id}" data-f="sname" data-id="${s.id}" value="${esc(s.name)}"></div>
   <div><label for="m${s.id}">পূর্ণ নম্বর</label><input id="m${s.id}" type="number" inputmode="numeric" data-f="marks" data-id="${s.id}" value="${s.marks}"></div>
   <div><label for="g${s.id}">টার্গেট</label><input id="g${s.id}" type="number" inputmode="numeric" data-f="target" data-id="${s.id}" value="${s.target}"></div></div>
   <button data-a="delsub" data-id="${s.id}" style="margin-top:8px">বিষয়টি মুছুন</button></details></div>`;
 }).join('');
 h += settings;
 h += `<details class="card" style="margin-top:14px" data-sid="wt" ${openSub.has('wt') ? 'open' : ''}><summary><h3 class="grow">লেভেলের গুরুত্ব</h3><span class="mute">খুলুন</span></summary><p class="mute">বেশি গুরুত্ব মানে রুটিনে বেশি ব্লক। এগুলো আমার প্রস্তাবিত মান।</p><div class="grid2">
  ${Object.keys(LV).map(l => `<div><label for="w${l}">${LV[l]}</label><input id="w${l}" type="number" step="0.1" inputmode="decimal" data-f="weight" data-l="${l}" value="${st.weights[l]}"></div>`).join('')}
  <div><label for="thm">মাঝারি শুরু (%)</label><input id="thm" type="number" inputmode="numeric" data-f="th" data-l="mid" value="${Math.round(st.th.mid * 100)}"></div>
  <div><label for="thg">ভালো শুরু (%)</label><input id="thg" type="number" inputmode="numeric" data-f="th" data-l="good" value="${Math.round(st.th.good * 100)}"></div></div></details>`;
 h += `<h2>ডেটা ও ব্যাকআপ</h2><div class="card"><p class="mute" style="margin-top:0">সব ডেটা শুধু এই ফোনে থাকে, কোনো সার্ভারে যায় না। ফোন বদল বা রিইনস্টলের আগে ব্যাকআপ ফাইল হোয়াটসঅ্যাপ বা ড্রাইভে রাখুন, পরে ‘ব্যাকআপ থেকে ফেরত আনুন’ দিয়ে ফাইলটি বাছলেই সব ফিরবে। ${persisted === true ? 'ব্রাউজার ডেটা স্থায়ীভাবে রাখছে।' : persisted === false ? 'ব্রাউজার এখনো স্থায়ী রাখার অনুমতি দেয়নি, তাই নিয়মিত ব্যাকআপ নিন।' : ''} ${S.lastBackup ? 'শেষ ব্যাকআপ: ' + nice(S.lastBackup) + '।' : 'এখনো ব্যাকআপ নেওয়া হয়নি।'}</p>
  <div class="row"><button class="pri" data-a="share">ব্যাকআপ সেভ করুন</button><button data-a="dl">ফাইল নামান</button><button data-a="imp">ব্যাকআপ থেকে ফেরত আনুন</button></div></div>
  <button data-a="reset" style="width:100%;margin-top:6px">সব মুছে নতুন করে শুরু</button>
  ${standalone() ? '' : `<button data-a="showinst" style="width:100%;margin-top:6px">অ্যাপ হিসেবে ইনস্টল করার নিয়ম</button>`}
  <p class="mute" style="text-align:center">সংস্করণ ${APPVER} · নম্বর বণ্টন ৫০তম বিসিএস থেকে চালু প্রিলি সিলেবাস অনুযায়ী</p>`;
 return h;
}
let synFilter = 'all';
function vSyllabus() {
 const dues = dueToday().length;
 let h = `<div class="row" style="margin-bottom:10px"><div class="grow"><span class="big">${bn(Math.round(progress() * 100))}%</span> <span class="mute">সিলেবাস শেষ</span></div>
  <div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr));min-width:220px"><button data-a="filt" data-v="all" class="${synFilter === 'all' ? 'on' : ''}" data-l="good">সব</button><button data-a="filt" data-v="due" class="${synFilter === 'due' ? 'on' : ''}" data-l="weak">আজ রিভিশন ${bn(dues)}</button></div></div>
  <p class="mute">টপিক পড়া হলে পাশের বোতামে চাপ দিন, ‘✓ শেষ’ হবে। বড় টপিক ভেঙে পড়তে চাইলে নিচের ‘সাব-টপিক’ খুলে ছোট ছোট অংশ যোগ করুন, প্রগ্রেস সেই অনুযায়ী বাড়বে। তখন ১, ৩, ৭ ও ২১ দিন পর রিভিশন আসবে।</p>`;
 h += S.subjects.filter(s => s.on).map(s => {
  let ts = S.topics.filter(t => t.sid === s.id);
  const all = ts.length, dn = ts.filter(t => t.status === 'done').length;
  if (synFilter === 'due') { ts = ts.filter(t => { const d = due(t); return d && d <= today(); }); if (!ts.length) return ''; }
  return `<details class="card" ${synFilter === 'due' || openSub.has(s.id) ? 'open' : ''} data-sid="${s.id}"><summary><div class="grow"><h3>${esc(s.name)}</h3><div class="bar"><i style="width:${progress(s.id) * 100}%"></i></div></div><span class="mute">${bn(Math.round(progress(s.id) * 100))}% · ${bn(dn)}/${bn(all)}</span></summary>
  ${ts.map(t => { const d = due(t); return `<div class="topic"><div><span>${esc(t.name)}</span>${t.status === 'done' ? `<div class="mute">${t.rev >= 4 ? 'রিভিশন সম্পূর্ণ' : `রিভিশন ${bn(t.rev)}/৪ · পরের: ${d <= today() ? '<b style="color:var(--acc)">আজ</b>' : nice(d)}`}</div>` : ''}</div>
   <details class="subs" data-sid="t${t.id}" ${openSub.has('t' + t.id) ? 'open' : ''}><summary class="mute">${t.subs && t.subs.length ? `সাব-টপিক ${bn(t.subs.filter(x => x.done).length)}/${bn(t.subs.length)}` : 'সাব-টপিক যোগ করুন'}</summary>
   ${(t.subs || []).map(x => `<div class="sub"><label class="grow"><input type="checkbox" data-f="subchk" data-t="${t.id}" data-id="${x.id}" ${x.done ? 'checked' : ''}><span>${esc(x.name)}</span></label><button data-a="delsubtopic" data-id="${t.id}" data-sid="${x.id}" aria-label="সাব-টপিক মুছুন" style="min-height:36px;padding:4px 10px">×</button></div>`).join('')}
   <div class="row" style="flex-wrap:nowrap;margin-top:6px"><input id="ns${t.id}" placeholder="নাম (কমা দিয়ে একাধিক)" aria-label="নতুন সাব-টপিক"><button data-a="addsubtopic" data-id="${t.id}">যোগ</button></div></details>
   <div class="row" style="gap:6px;flex-wrap:nowrap">${d && d <= today() ? `<button class="ok" data-a="rev" data-id="${t.id}" style="font-size:14px">রিভিশন হলো</button>` : ''}<button class="st ${t.status === 'done' ? 'done' : ''}" data-a="cyc" data-id="${t.id}" aria-pressed="${t.status === 'done'}">${t.status === 'done' ? '✓ শেষ' : 'বাকি'}</button><button data-a="deltop" data-id="${t.id}" aria-label="টপিক মুছুন" style="padding:8px 10px">×</button></div></div>`; }).join('')}
  ${synFilter === 'all' ? `<div class="row" style="margin-top:10px;flex-wrap:nowrap"><input id="nt${s.id}" placeholder="নতুন টপিক" aria-label="নতুন টপিক"><button data-a="addtop" data-id="${s.id}">যোগ</button></div>` : ''}</details>`;
 }).join('');
 if (synFilter === 'due' && !dues) h += `<div class="card empty">আজ কোনো রিভিশন বাকি নেই।</div>`;
 return h;
}
const openSub = new Set();
function vTests() {
 const tests = [...S.tests].sort((a, b) => a.date < b.date ? -1 : 1), tg = target();
 let h = `<div class="card"><div class="row"><div class="grow"><h3>মোট নম্বর</h3><div class="mute">টার্গেট ${bn(tg)}, ২০০-এর মধ্যে নিট নম্বর</div></div>${tests.length ? `<div class="big">${num(total(tests.at(-1)))}</div>` : ''}</div><svg id="chart" height="190" role="img" aria-label="টেস্টের মোট নম্বরের গ্রাফ"></svg></div>`;
 const act = active(), dr = S.draft || (S.draft = { date: today(), scores: {} }), rw = S.testMode === 'rw';
 h += `<h2>নতুন টেস্ট</h2><div class="card"><label for="td">তারিখ</label><input id="td" type="date" data-f="tdate" value="${dr.date}">
  <p class="mute">${rw ? 'প্রতি বিষয়ে কয়টি সঠিক আর কয়টি ভুল লিখুন। ভুলে ০.৫ কাটা হবে, নিট নম্বর নিজে আসবে।' : 'প্রতি বিষয়ে আপনার নিট নম্বর লিখুন (ভুলে ০.৫ কাটার পরের নম্বর)।'} যে বিষয় টেস্টে ছিল না, খালি রাখুন।</p>
  ${rw ? '<div class="tin mute" style="border:0"><span>বিষয়</span><span style="text-align:center">সঠিক</span><span style="text-align:center">ভুল</span><span style="text-align:right">নিট</span></div>' : ''}
  ${act.map(s => { const x = dr.scores[s.id] || { r: '', w: '' }, nm = esc(s.name); return rw
   ? `<div class="tin"><span>${nm} <span class="mute">/${bn(s.marks)}</span></span><input id="r${s.id}" type="number" inputmode="numeric" min="0" max="${s.marks}" data-f="sc" data-k="r" data-id="${s.id}" value="${x.r}" aria-label="${nm} সঠিক"><input id="x${s.id}" type="number" inputmode="numeric" min="0" max="${s.marks}" data-f="sc" data-k="w" data-id="${s.id}" value="${x.w}" aria-label="${nm} ভুল"><b id="nn${s.id}">${x.r !== '' ? num(net(x)) : '–'}</b></div>`
   : `<div class="tin n"><span>${nm} <span class="mute">/${bn(s.marks)}</span></span><input id="r${s.id}" type="number" inputmode="decimal" step="0.5" min="0" max="${s.marks}" data-f="sc" data-k="n" data-id="${s.id}" value="${x.r !== '' ? net(x) : ''}" aria-label="${nm} নিট নম্বর"></div>`; }).join('')}
  <button data-a="tmode" style="margin-top:10px;min-height:36px;font-size:14px">${rw ? 'শুধু নিট নম্বর লিখব' : 'সঠিক ও ভুল আলাদা লিখব'}</button>
  <div class="row" style="margin-top:12px"><div class="grow">মোট <b id="dtot">${num(total(dr))}</b></div><span id="derr" class="mute" style="color:var(--acc)"></span><button class="pri" data-a="savetest">টেস্ট সেভ করুন</button></div></div>`;
 h += `<h2>শেষ ৩ টেস্টের গড়</h2><div class="card">${act.map(s => { const p = testPct(s.id), l = testLevel(s.id); return `<div class="row" style="margin:4px 0"><span class="grow">${esc(s.name)}</span>${p === null ? '<span class="mute">টেস্ট নেই</span>' : `<b>${bn(Math.round(p * 100))}%</b> ${tag(l)}`}</div>`; }).join('')}</div>`;
 h += `<h2>আগের টেস্ট (${bn(tests.length)})</h2>` + (tests.length ? `<div class="card">${[...tests].reverse().map(t => { const v = total(t), d = v - tg; return `<div class="topic"><div><b>${nice(t.date)}</b><div class="mute">মোট ${num(v)} · টার্গেট থেকে <span style="color:${d < 0 ? 'var(--acc)' : 'inherit'}">${d >= 0 ? '+' : '−'}${num(Math.abs(d))}</span></div></div><button data-a="deltest" data-id="${t.id}" aria-label="টেস্ট মুছুন">মুছুন</button></div>`; }).join('')}</div>` : `<div class="card empty">এখনো কোনো টেস্ট নেই। প্রতি শুক্রবার একটি টেস্ট দিয়ে নম্বর লিখুন।</div>`);
 return h;
}
function drawChart() {
 const svg = $('chart'); if (!svg) return;
 const W = svg.clientWidth || 300, H = 190, p = { l: 34, r: 12, t: 12, b: 26 };
 const tests = [...S.tests].sort((a, b) => a.date < b.date ? -1 : 1).slice(-12), tg = target();
 const max = Math.max(200, ...tests.map(total)), y = v => p.t + (H - p.t - p.b) * (1 - v / max);
 const x = i => p.l + (tests.length < 2 ? (W - p.l - p.r) / 2 : i * (W - p.l - p.r) / (tests.length - 1));
 let g = [0, 50, 100, 150, 200].map(v => `<line x1="${p.l}" x2="${W - p.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${p.l - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--mute)">${bn(v)}</text>`).join('');
 g += `<line x1="${p.l}" x2="${W - p.r}" y1="${y(tg)}" y2="${y(tg)}" stroke="var(--acc)" stroke-dasharray="5 4"/><text x="${W - p.r}" y="${y(tg) - 6}" text-anchor="end" font-size="12" fill="var(--acc)">টার্গেট ${bn(tg)}</text>`;
 if (!tests.length) g += `<text x="${W / 2}" y="${H / 2 + 20}" text-anchor="middle" font-size="14" fill="var(--mute)">টেস্ট দিলে এখানে গ্রাফ আসবে</text>`;
 else {
  g += `<polyline fill="none" stroke="var(--pri)" stroke-width="3" points="${tests.map((t, i) => `${x(i)},${y(total(t))}`).join(' ')}"/>`;
  g += tests.map((t, i) => `<circle cx="${x(i)}" cy="${y(total(t))}" r="4.5" fill="var(--pri)"/>`).join('');
  g += tests.map((t, i) => (tests.length <= 6 || i % 2 === 0 || i === tests.length - 1) ? `<text x="${x(i)}" y="${H - 6}" text-anchor="middle" font-size="12" fill="var(--mute)">${nice(t.date)}</text>` : '').join('');
 }
 svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = g;
}
const chartRO = new ResizeObserver(drawChart);

// ---------- render ----------
const VIEWS = { setup: vSetup, today: vToday, routine: vRoutine, subjects: vSubjects, syllabus: vSyllabus, tests: vTests };
const cur = () => VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'today';
function render(keepScroll) {
 const v = cur(), y = scrollY;
 header(v); $('nav').style.display = v === 'setup' ? 'none' : '';
 $('view').innerHTML = VIEWS[v]();
 document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.v === v));
 if (v === 'tests') { chartRO.disconnect(); chartRO.observe($('chart')); drawChart(); }
 if (keepScroll) scrollTo(0, y);
}
// back button: go to the previous screen of the app, or home if there is none
const trail = [location.hash || '#today'];
addEventListener('hashchange', () => {
 const h = location.hash || '#today';
 if (trail.length > 1 && trail[trail.length - 2] === h) trail.pop(); else if (trail[trail.length - 1] !== h) trail.push(h);
 if (!$('sheet').hidden) closeSheet();
 render(); scrollTo(0, 0);
});
$('hd').addEventListener('click', e => { if (e.target.closest('[data-back]')) { if (trail.length > 1) history.back(); else location.hash = '#today'; } });

// ---------- bottom sheet ----------
let sheetCtx = null;
function openSheet(html) { $('sheetBody').innerHTML = html; $('sheet').hidden = false; document.body.style.overflow = 'hidden'; const f = $('sheetBody').querySelector('input,button'); f && f.focus(); }
function closeSheet() { $('sheet').hidden = true; document.body.style.overflow = ''; sheetCtx = null; }
function openPick(d, b) {
 sheetCtx = { d, b }; const cur = pick(plan().seq, d, b);
 openSheet(`<h3>${DAYS[d]} · ব্লক ${bn(b + 1)}</h3><p class="mute" style="margin:4px 0 10px">এই ব্লকে কোন বিষয় পড়বেন?</p>
 ${active().map(s => `<button class="opt ${s.id === cur ? 'on' : ''}" data-set="${s.id}"><span class="grow">${esc(s.name)}</span>${tag(level(s))}</button>`).join('')}
 <button class="opt" data-set="">অটো রুটিন অনুযায়ী</button><button data-close style="width:100%;margin-top:6px">বন্ধ করুন</button>`);
}
function openAdd() {
 sheetCtx = { add: true };
 openSheet(`<h3>নতুন বিষয় যোগ করুন</h3><p class="mute" style="margin:4px 0 10px">যেমন: ব্যাংক বা প্রাইমারির জন্য নতুন বিষয়।</p>
 <label for="ns">বিষয়ের নাম</label><input id="ns" placeholder="যেমন: সাধারণ জ্ঞান" maxlength="60">
 <label for="nm" style="margin-top:10px">কত নম্বরের প্রশ্ন আসে</label><input id="nm" type="number" inputmode="numeric" value="20" min="1" max="500">
 <button class="pri" data-addgo style="width:100%;margin-top:14px">যোগ করুন</button><button data-close style="width:100%;margin-top:6px">বন্ধ করুন</button>`);
}
$('sheet').addEventListener('click', e => {
 const t = e.target;
 if (t.id === 'sheetBg' || t.closest('[data-close]')) return closeSheet();
 const o = t.closest('[data-set]');
 if (o && sheetCtx) {
  const k = sheetCtx.d + ':' + sheetCtx.b, before = snapshot(); S.over = S.over || {};
  o.dataset.set ? S.over[k] = o.dataset.set : delete S.over[k];
  closeSheet(); save(); render(true); return toast('রুটিন বদলেছে', () => { S = JSON.parse(before); });
 }
 if (t.closest('[data-addgo]')) {
  const n = $('ns').value.trim(), m = Math.max(1, +$('nm').value || 20);
  if (!n) { $('ns').focus(); return; }
  const id = 's' + uid(); S.subjects.push({ id, name: n, marks: m, target: Math.round(m * .6), on: true, level: 'mid' });
  openSub.add(id); closeSheet(); save(); location.hash = '#syllabus'; render(); toast(`‘${n}’ যোগ হয়েছে। নিচে টপিক যোগ করুন`);
 }
});
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('sheet').hidden) closeSheet(); if (e.key === 'Enter' && e.target.id === 'ns') $('sheet').querySelector('[data-addgo]').click(); });

// ---------- toast with undo ----------
let undoFn = null, tTimer;
function toast(msg, undo, label) {
 $('tmsg').textContent = msg; undoFn = undo || null; $('tbtn').textContent = label || 'ফিরিয়ে আনুন';
 $('tbtn').style.display = undo ? '' : 'none'; $('toast').style.display = 'flex';
 clearTimeout(tTimer); tTimer = setTimeout(() => { $('toast').style.display = 'none'; undoFn = null; }, 6000);
}
$('tbtn').addEventListener('click', () => { if (undoFn) { undoFn(); save(); render(true); } $('toast').style.display = 'none'; });
function snapshot() { return JSON.stringify(S); }
function undoable(msg, fn) { const before = snapshot(); fn(); save(); render(true); toast(msg, () => { S = JSON.parse(before); }); }

// ---------- backup ----------
const fname = () => `bcs-planner-backup-${today()}.json`;
const blob = () => new Blob([JSON.stringify({ ...S, draft: null }, null, 1)], { type: 'application/json' });
function download() {
 const a = document.createElement('a'); a.href = URL.createObjectURL(blob()); a.download = fname();
 document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
 S.lastBackup = today(); save(); render(true); toast('ব্যাকআপ ফাইল ডাউনলোড ফোল্ডারে গেছে');
}
async function share() {
 const f = new File([blob()], fname(), { type: 'application/json' });
 if (navigator.canShare?.({ files: [f] })) {
  try { await navigator.share({ files: [f], title: 'বিসিএস প্ল্যানার ব্যাকআপ', text: 'বিসিএস প্ল্যানার ব্যাকআপ ফাইল (রিইনস্টলের পর এটি দিয়ে ডেটা ফেরত আনা যাবে)' }); S.lastBackup = today(); save(); render(true); toast('ব্যাকআপ পাঠানো হয়েছে'); }
  catch (e) { if (e.name !== 'AbortError') download(); }
 } else download();
}
$('imp').addEventListener('change', async e => {
 const f = e.target.files[0]; e.target.value = ''; if (!f) return;
 try {
  const d = JSON.parse(await f.text());
  if (d.v !== 1 || !Array.isArray(d.subjects) || !Array.isArray(d.topics) || !Array.isArray(d.tests)) throw 0;
  const used = S.tests.length || S.topics.some(t => t.status !== 'todo');
  if (used && !confirm(`এই ব্যাকআপে ${d.tests.length}টি টেস্ট ও ${d.topics.filter(t => t.status === 'done').length}টি শেষ করা টপিক আছে। এখনকার সব ডেটা এটা দিয়ে বদলে যাবে। চালিয়ে যাবেন?`)) return;
  const before = snapshot(); S = { ...fresh(), ...d, settings: { ...fresh().settings, ...d.settings }, onboarded: true, lastBackup: today() }; if (d.seedV !== 1) { delete S.seedV; seedInto(S); } save(); if (cur() === 'setup') location.hash = '#today'; else render();
  toast(`ব্যাকআপ থেকে সব ফেরত এসেছে (${bn(d.tests.length)}টি টেস্ট, ${bn(d.topics.filter(t => t.status === 'done').length)}টি শেষ টপিক)`, () => { S = JSON.parse(before); });
 } catch { toast('ফাইলটি এই অ্যাপের ব্যাকআপ নয়'); }
});

// ---------- events ----------
$('view').addEventListener('click', e => {
 const b = e.target.closest('[data-a]'); if (!b) return;
 const a = b.dataset.a, id = b.dataset.id, d = today();
 const T = () => S.topics.find(t => t.id === id), U = () => sub(id);
 if (a === 'blk') {
  const l = S.log[d] || (S.log[d] = []), i = +b.dataset.b;
  if (l.includes(i)) l.splice(l.indexOf(i), 1);
  else {
   l.push(i); const t = nextTopic(b.dataset.sid);
   if (t) { if (t.status === 'todo') t.status = 'doing'; save(); render(true); const tid = t.id; return toast(`‘${t.name}’ কি পুরো শেষ?`, () => { const x = S.topics.find(q => q.id === tid); if (x) Object.assign(x, { status: 'done', done: d, rev: 0 }); }, 'হ্যাঁ, শেষ'); }
  }
 }
 else if (a === 'tdone') { const t = T(); return undoable(`‘${t.name}’ শেষ, ১ দিন পর রিভিশন আসবে`, () => Object.assign(t, { status: 'done', done: d, rev: 0 })); }
 else if (a === 'rev') { const t = T(); return undoable(`রিভিশন ${t.rev + 1} হয়েছে`, () => t.rev++); }
 else if (a === 'cyc') { const t = T(); t.status = t.status === 'done' ? 'todo' : 'done'; t.done = t.status === 'done' ? d : null; t.rev = 0; (t.subs || []).forEach(x => x.done = t.status === 'done'); }
 else if (a === 'addsubtopic') {
  const t = T(), inp = $('ns' + id), names = inp.value.split(/[,،\n]/).map(x => x.trim()).filter(Boolean);
  if (!names.length) return inp.focus();
  t.subs = t.subs || []; names.forEach(n => t.subs.push({ id: uid(), name: n, done: t.status === 'done' })); openSub.add('t' + id);
 }
 else if (a === 'delsubtopic') { const t = T(), x = t.subs.find(q => q.id === b.dataset.sid); return undoable(`‘${x.name}’ মুছে গেছে`, () => { t.subs.splice(t.subs.indexOf(x), 1); sync(t); }); }
 else if (a === 'deltop') { const t = T(); return undoable(`‘${t.name}’ মুছে গেছে`, () => S.topics.splice(S.topics.indexOf(t), 1)); }
 else if (a === 'addtop') { const inp = $('nt' + id), n = inp.value.trim(); if (!n) return inp.focus(); S.topics.push({ id: uid(), sid: id, name: n, status: 'todo', done: null, rev: 0 }); openSub.add(id); }
 else if (a === 'filt') synFilter = b.dataset.v;
 else if (a === 'lv') { if (S.settings.source === 'test' && testLevel(id)) return toast('এখন টেস্ট থেকে লেভেল নিচ্ছে। নিজে বাছতে ওপরে ‘আমি নিজে বাছব’ দিন'); U().level = b.dataset.l; }
 else if (a === 'on') U().on = !U().on;
 else if (a === 'addsub') return openAdd();
 else if (a === 'pick') return openPick(+b.dataset.d, +b.dataset.b);
 else if (a === 'resetover') { return undoable('অটো রুটিনে ফিরেছে', () => { S.over = {}; }); }
 else if (a === 'delsub') { const s = U(); return undoable(`‘${s.name}’ মুছে গেছে`, () => { S.subjects.splice(S.subjects.indexOf(s), 1); S.topics = S.topics.filter(t => t.sid !== s.id); }); }
 else if (a === 'onb') S.onboarded = true;
 else if (a === 'finish') { S.onboarded = true; save(); location.hash = '#today'; return; }
 else if (a === 'tmode') S.testMode = S.testMode === 'rw' ? 'net' : 'rw';
 else if (a === 'install') { installEvt?.prompt(); installEvt?.userChoice.finally(() => { installEvt = null; render(true); }); return; }
 else if (a === 'noinst') S.hideInstall = true;
 else if (a === 'copylink') { const u = location.origin + location.pathname; (navigator.clipboard?.writeText(u) || Promise.reject()).then(() => toast('লিংক কপি হয়েছে'), () => prompt('লিংকটি কপি করুন', u)); return; }
 else if (a === 'showinst') { S.hideInstall = false; save(); location.hash = '#today'; return; }
 else if (a === 'share') return share();
 else if (a === 'dl') return download();
 else if (a === 'imp') return $('imp').click();
 else if (a === 'reset') { if (!confirm('সব টেস্ট, অগ্রগতি ও সেটিং মুছে যাবে। আগে ব্যাকআপ নিয়েছেন?')) return; return undoable('সব মুছে নতুন করে শুরু হয়েছে', () => { S = freshSeeded(); }); }
 else if (a === 'deltest') { const t = S.tests.find(x => x.id === id); return undoable(`${nice(t.date)}-এর টেস্ট মুছে গেছে`, () => S.tests.splice(S.tests.indexOf(t), 1)); }
 else if (a === 'savetest') {
  const dr = S.draft, err = active().find(s => { const x = dr.scores[s.id]; return x && (+x.r || 0) + (+x.w || 0) > s.marks; });
  if (err) return $('derr').textContent = `${err.name}: সঠিক আর ভুল মিলে ${bn(err.marks)}-এর বেশি`;
  const sc = {}; Object.entries(dr.scores).forEach(([k, x]) => { if (x.r !== '' || x.w !== '') sc[k] = { r: +x.r || 0, w: +x.w || 0 }; });
  if (!Object.keys(sc).length) return $('derr').textContent = 'অন্তত একটি বিষয়ের নম্বর দিন';
  S.tests.push({ id: uid(), date: dr.date || d, scores: sc }); S.draft = null; save(); render(true); return toast('টেস্ট সেভ হয়েছে');
 }
 save(); render(true);
});
$('view').addEventListener('toggle', e => { const s = e.target.dataset?.sid; if (s) e.target.open ? openSub.add(s) : openSub.delete(s); }, true);
$('view').addEventListener('change', e => {
 const el = e.target, f = el.dataset.f, st = S.settings; if (!f) return;
 const n = parseFloat(el.value);
 if (f === 'blocks') st.blocks = +el.value;
 else if (f === 'minutes' && n >= 20 && n <= 180) st.minutes = n;
 else if (f === 'months' && n >= 1 && n <= 24) st.months = n;
 else if (f === 'start' && el.value) st.start = el.value;
 else if (f === 'source') st.source = el.value;
 else if (f === 'time') st.times[+el.dataset.b] = el.value;
 else if (f === 'weight' && n > 0) st.weights[el.dataset.l] = n;
 else if (f === 'th' && n >= 0 && n <= 100) st.th[el.dataset.l] = n / 100;
 else if (f === 'sname') sub(el.dataset.id).name = el.value.trim() || 'নতুন বিষয়';
 else if (f === 'marks' && n > 0) sub(el.dataset.id).marks = n;
 else if (f === 'target' && n >= 0) sub(el.dataset.id).target = n;
 else if (f === 'subchk') { const t = S.topics.find(q => q.id === el.dataset.t), x = t && t.subs.find(q => q.id === el.dataset.id); if (!x) return; x.done = el.checked; sync(t); }
 else if (f === 'sc' || f === 'tdate') return;
 else return render(true);
 save(); render(true);
});
$('view').addEventListener('input', e => {
 const el = e.target, f = el.dataset.f; if (!S.draft) return;
 if (f === 'tdate') S.draft.date = el.value;
 else if (f === 'sc') {
  const x = S.draft.scores[el.dataset.id] || (S.draft.scores[el.dataset.id] = { r: '', w: '' });
  if (el.dataset.k === 'n') { x.r = el.value; x.w = ''; } else x[el.dataset.k] = el.value;
  const nn = $('nn' + el.dataset.id); if (nn) nn.textContent = x.r !== '' || x.w !== '' ? num(net(x)) : '–';
  $('dtot').textContent = num(total(S.draft)); $('derr').textContent = '';
 } else return;
 save();
});

if (!S.onboarded) location.replace('#setup');
render();
askPersist().then(() => { if (cur() === 'subjects') render(true); });
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
 const had = !!navigator.serviceWorker.controller;
 navigator.serviceWorker.register('sw.js').catch(() => { });
 navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) toast('নতুন সংস্করণ এসেছে, অ্যাপ আবার খুললে দেখবেন'); });
}
window.__bcs = { plan, get S() { return S; } };
}
