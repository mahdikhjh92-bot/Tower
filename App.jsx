import { useEffect, useMemo, useState } from "react";
import { BookOpen, Brain, Boxes, ChartNoAxesColumnIncreasing, Check, ChevronLeft, GraduationCap, Layers, RotateCcw, Search, Settings2, Sparkles, Volume2, X } from "lucide-react";
import { initialWords } from "./words.js";
import Expressions from "./Expressions.jsx";
const KEY = "lexitower-v1";
const intervals = [0, 1, 3, 7, 14];
const fresh = () => initialWords.map(w => ({ ...w, box: 1, due: new Date().toISOString().slice(0,10), correct: 0, wrong: 0 }));
const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved) && saved.length) {
      const savedById = new Map(saved.map(w => [w.id, w]));
      const merged = initialWords.map(base => {
        const old = savedById.get(base.id) || {};
        return {
          ...base,
          ...old,
          synonyms: base.synonyms || old.synonyms || [],
          box: old.box ?? 1,
          due: old.due || today(),
          correct: old.correct ?? 0,
          wrong: old.wrong ?? 0
        };
      });
      const extra = saved.filter(w => !initialWords.some(base => base.id === w.id));
      return [...merged, ...extra];
    }
  } catch {}
  return fresh();
};
const today = () => new Date().toISOString().slice(0,10);
const dueDate = days => { const d = new Date(); d.setDate(d.getDate() + days); return d.toISOString().slice(0,10); };

function App() {
  const [words, setWords] = useState(load);
  const [page, setPage] = useState("home");
  const [cardId, setCardId] = useState(null);
  const [flipped, setFlipped] = useState(false);
  const [quiz, setQuiz] = useState(null);
  const [answer, setAnswer] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(words)), [words]);

  const dueWords = useMemo(() => words.filter(w => w.due <= today()), [words]);
  const selectedCard = words.find(w => w.id === cardId);
  const counts = [1,2,3,4,5].map(n => words.filter(w => w.box === n).length);
  const mastered = words.filter(w => w.box === 5).length;
    const totalCorrect = words.reduce((n,w) => n + w.correct, 0);
  const totalAnswered = words.reduce((n,w) => n + w.correct + w.wrong, 0);
  const accuracy = totalAnswered ? Math.round(totalCorrect / totalAnswered * 100) : 0;

  function notify(message) { setToast(message); window.setTimeout(() => setToast(""), 2200); }
  function startCards(list = dueWords) {
    if (!list.length) { notify("فعلاً لغت آماده مرور نداری."); return; }
    setCardId(list[0].id); setFlipped(false); setPage("cards");
  }
  function grade(known) {
    setWords(old => old.map(w => {
      if (w.id !== cardId) return w;
      const box = known ? Math.min(5, w.box + 1) : 1;
      return { ...w, box, correct: w.correct + (known ? 1 : 0), wrong: w.wrong + (known ? 0 : 1), due: dueDate(intervals[box - 1]) };
    }));
    const list = dueWords.filter(w => w.id !== cardId);
    if (list.length) { setCardId(list[0].id); setFlipped(false); }
    else { setCardId(null); setPage("home"); notify("جلسه مرور تمام شد."); }
  }
  function startQuiz() {
    const available = dueWords.length ? dueWords : words;
    const pool = available.filter(w => w.synonyms?.length);
    if (!pool.length) {
      notify("برای آزمون مترادف، هنوز واژه کافی وجود ندارد.");
      return;
    }
    const item = pool[Math.floor(Math.random() * pool.length)];
    setQuiz(item);
    setAnswer(null);
    setSubmitted(false);
    setPage("quiz");
  }
  const quizCorrectAnswer = quiz?.synonyms?.[0] || "";
  const options = useMemo(() => {
    if (!quiz?.synonyms?.length) return [];
    const distractors = words
      .filter(w => w.id !== quiz.id)
      .flatMap(w => w.synonyms || [])
      .filter(s => s && !quiz.synonyms.includes(s));
    const unique = [...new Set(distractors)]
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return [...unique, quizCorrectAnswer]
      .sort(() => Math.random() - 0.5);
  }, [quiz?.id, words]);
  function submitQuiz() {
    if (!answer || submitted) return;
    const ok = answer === quizCorrectAnswer;
    setWords(old => old.map(w =>
      w.id === quiz.id
        ? {
            ...w,
            correct: w.correct + (ok ? 1 : 0),
            wrong: w.wrong + (ok ? 0 : 1),
            box: ok ? Math.min(5, w.box + 1) : 1,
            due: dueDate(ok ? intervals[Math.min(4, w.box)] : 0)
          }
        : w
    ));
    setSubmitted(true);
  }
  function nextQuiz() { startQuiz(); }
  const nav = [
  ["home","داشبورد",ChartNoAxesColumnIncreasing],
  ["cards","فلش‌کارت",Layers],
  ["quiz","آزمون",Brain],
  ["boxes","جعبه‌های لایتنر",Boxes],
  ["vocab","واژگان",BookOpen],
  ["expressions","فیلم و سریال",Sparkles]
];
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><GraduationCap size={25}/></div><div><b>LexiTower</b><small>ENGLISH LEARNING</small></div></div>
      <div className="side-label">منوی اصلی</div>
      <nav>{nav.map(([id,label,Icon]) => <button key={id} className={page===id?"nav-item active":"nav-item"} onClick={()=>{setPage(id);setCardId(null)}}><Icon size={19}/><span>{label}</span>{id==="cards" && dueWords.length>0 && <em>{dueWords.length}</em>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="mini-tower">✦</div><b>قدم‌های کوچک،</b><b>پیشرفت ماندگار.</b><p>هر روز فقط ۱۵ دقیقه تمرین کن.</p></div>
      <div className="side-footer">نسخه آزمایشی ۱.۰</div>
    </aside>
    <main className="main">
      <header className="topbar"><div><div className="eyebrow">فضای یادگیری شخصی</div><h1>{({home:"داشبورد",cards:"مرور فلش‌کارت‌ها",quiz:"آزمون واژگان",expressions:"انگلیسی فیلم و سریال",boxes:"سیستم لایتنر",vocab:"بانک واژگان"})[page]}</h1></div><div className="top-actions"><span className="date-pill">{new Intl.DateTimeFormat("fa-IR",{weekday:"long",day:"numeric",month:"long"}).format(new Date())}</span><div className="avatar">L</div></div></header>
      {page==="home" && <Dashboard words={words} dueWords={dueWords} counts={counts} mastered={mastered} accuracy={accuracy} onCards={()=>startCards()} onQuiz={startQuiz} onBoxes={()=>setPage("boxes")}/>}
      {page==="cards" && <section className="content"><div className="section-heading"><div><h2>مرور هوشمند</h2><p>لغت را به خاطر بیاور، سپس پاسخ را بررسی کن.</p></div><span className="soft-badge">{dueWords.length} لغت در انتظار مرور</span></div>
        {selectedCard ? <div className="flash-wrap"><div className="flash-top"><span>جعبه {selectedCard.box} از ۵</span><span>مرور روزانه</span></div><div className="flash-card"><span className="level-tag">{selectedCard.level}</span>{!flipped ? <><div className="word">{selectedCard.word}</div><div className="phonetic">{selectedCard.phonetic}</div><button className="sound-button" onClick={()=>{const u=new SpeechSynthesisUtterance(selectedCard.word);u.lang="en-US";speechSynthesis.speak(u)}}><Volume2 size={17}/> شنیدن تلفظ</button><button className="primary reveal" onClick={()=>setFlipped(true)}>نمایش معنی <ChevronLeft size={18}/></button></> : <><div className="word small-word">{selectedCard.word}</div><div className="meaning">{selectedCard.meaning}</div>{selectedCard.synonyms?.length > 0 && <div className="synonyms"><b>مترادف‌ها:</b> {selectedCard.synonyms.join(" · ")}</div>}<div className="example"><p>{selectedCard.example}</p><small>{selectedCard.translation}</small></div><div className="grade-actions"><button className="wrong" onClick={()=>grade(false)}><X size={17}/> بلد نبودم</button><button className="right" onClick={()=>grade(true)}><Check size={17}/> بلد بودم</button></div></>}</div><p className="hint"><Sparkles size={15}/> پاسخ درست، لغت را به جعبه بعدی می‌برد؛ پاسخ اشتباه آن را به جعبه اول برمی‌گرداند.</p></div> : <Empty title="مروری برای امروز باقی نمانده" text="لغات جدید اضافه کن یا بعداً دوباره سر بزن." action={()=>setPage("vocab")} actionText="مشاهده واژگان"/>}
      </section>}
      {page==="quiz" && <section className="content"><div className="section-heading"><div><h2>آزمون چهارگزینه‌ای</h2><p>نزدیک‌ترین مترادف کلمه را انتخاب کن.</p></div><span className="soft-badge">تمرین فعال</span></div>{quiz ? <div className="quiz-card"><div className="quiz-number">QUESTION · واژگان</div><h2>{quiz.word}</h2><p className="phonetic">{quiz.phonetic}</p><div className="options">{options.map(o=><button key={o} disabled={submitted} onClick={()=>setAnswer(o)} className={`option ${answer===o?"chosen":""} ${submitted&&o===quizCorrectAnswer?"is-correct":""} ${submitted&&answer===o&&o!==quizCorrectAnswer?"is-wrong":""}`}><span>{o}</span><span>{answer===o?"●":"○"}</span></button>)}</div>{submitted ? <div className="feedback">{answer===quizCorrectAnswer?"آفرین، پاسخ درست بود.":"این یکی را از دست دادی. پاسخ صحیح: "+quizCorrectAnswer}</div> : <button className="primary full" disabled={!answer} onClick={submitQuiz}>ثبت پاسخ</button>}<button className="text-button" onClick={nextQuiz}>سؤال بعدی <ChevronLeft size={16}/></button></div> : <div className="start-quiz"><div className="big-icon"><Brain size={35}/></div><h2>آماده‌ای خودت را بسنجی؟</h2><p>سؤالات از بانک واژگان انتخاب می‌شوند. پاسخ اشتباه باعث بازگشت لغت به جعبه اول می‌شود.</p><button className="primary" onClick={startQuiz}>شروع آزمون</button></div>}</section>}
      {page==="boxes" && <section className="content"><div className="section-heading"><div><h2>پنج جعبه لایتنر</h2><p>جایگاه هر لغت بر اساس عملکرد تو تغییر می‌کند.</p></div></div><div className="box-grid">{counts.map((count,i)=><div className="leitner-box" key={i}><div className={`box-number box-${i+1}`}>{i+1}</div><div><b>جعبه {i+1}</b><small>{["مرور روزانه","مرور یک روز در میان","مرور هر ۳ روز","مرور هفتگی","مرور هر دو هفته"][i]}</small></div><strong>{count}</strong></div>)}</div><div className="table-card"><h3>وضعیت واژگان</h3>{words.map(w=><div className="word-row" key={w.id}><div><b>{w.word}</b><small>{w.meaning}</small></div><span className={`box-chip c${w.box}`}>جعبه {w.box}</span><small>مرور: {w.due===today()?"امروز":new Date(w.due+"T12:00:00").toLocaleDateString("fa-IR")}</small></div>)}</div></section>}
      {page==="vocab" && <section className="content"><div className="section-heading"><div><h2>بانک واژگان</h2><p>مجموعه لغات فعلی اپلیکیشن</p></div><span className="soft-badge">{words.length} واژه</span></div><div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="جست‌وجوی کلمه یا معنی..."/></div><div className="vocab-grid">{words.filter(w=>(w.word+" "+w.meaning+" "+(w.synonyms || []).join(" ")).toLowerCase().includes(query.toLowerCase())).map(w=><article className="vocab-card" key={w.id}><div><span className="level-tag">{w.level}</span><span className={`box-chip c${w.box}`}>جعبه {w.box}</span></div><h3>{w.word}</h3><small className="phonetic">{w.phonetic}</small><p>{w.meaning}</p>{w.synonyms?.length > 0 && <div className="synonyms"><b>مترادف‌ها:</b> {w.synonyms.join(" · ")}</div>}<div className="vocab-example">{w.example}</div></article>)}</div></section>}{page==="expressions" && <Expressions/>}
      <footer className="main-footer"><span>LexiTower</span><span>یادگیری با تکرار هوشمند</span></footer>
    </main>
    {toast && <div className="toast">{toast}</div>}
  </div>;
}

function Dashboard({words,dueWords,counts,mastered,accuracy,onCards,onQuiz,onBoxes}) {
  const progress = words.length ? Math.round(mastered/words.length*100) : 0;
  return <div className="content">
    <section className="welcome-banner"><div><span className="banner-kicker">YOUR DAILY ENGLISH ROUTINE</span><h2>هر روز یک قدم جلوتر.</h2><p>یادگیری زبان با مرور هوشمند، تمرین و تکرار.</p><button className="banner-button" onClick={onCards}>شروع مرور امروز <ChevronLeft size={17}/></button></div><div className="banner-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="tower-symbol"><GraduationCap size={62}/></div><span className="star star-a">✦</span><span className="star star-b">✧</span></div></section>
    <div className="stats-grid"><Stat icon={BookOpen} label="کل واژگان" value={words.length} note="در بانک واژگان"/><Stat icon={Layers} label="آماده مرور" value={dueWords.length} note="برای تمرین امروز"/><Stat icon={Sparkles} label="تسلط‌یافته" value={mastered} note="در جعبه پنجم"/><Stat icon={ChartNoAxesColumnIncreasing} label="دقت پاسخ‌ها" value={`${accuracy}%`} note="بر اساس آزمون‌ها"/></div>
    <div className="dashboard-grid"><section className="panel progress-panel"><div className="panel-title"><div><h3>پیشرفت یادگیری</h3><p>تعداد لغاتی که به جعبه پنجم رسیده‌اند</p></div><span className="progress-percent">{progress}%</span></div><div className="progress-track"><div style={{width:`${progress}%`}}/></div><div className="progress-legend"><span>شروع مسیر</span><span>{mastered} از {words.length} لغت</span></div><button className="subtle-button" onClick={onBoxes}>مشاهده جعبه‌ها <ChevronLeft size={16}/></button></section>
          <section className="panel quick-panel"><h3>تمرین سریع</h3><p>یک فعالیت انتخاب کن و جلسه امروز را شروع کن.</p><button onClick={onCards}><span className="quick-icon blue"><Layers size={19}/></span><span><b>مرور فلش‌کارت</b><small>یادآوری لغات زمان‌بندی‌شده</small></span><ChevronLeft size={18}/></button><button onClick={onQuiz}><span className="quick-icon purple"><Brain size={19}/></span><span><b>آزمون واژگان</b><small>سنجش حافظه و یادگیری</small></span><ChevronLeft size={18}/></button></section></div>
    <section className="panel boxes-overview"><div className="panel-title"><div><h3>پراکندگی لغات در جعبه‌ها</h3><p>وضعیت فعلی سیستم لایتنر</p></div><button className="subtle-button" onClick={onBoxes}>جزئیات <ChevronLeft size={16}/></button></div><div className="box-bars">{counts.map((n,i)=><div key={i} className="bar-item"><div className="bar-track"><div style={{height:`${Math.max(n/Math.max(words.length,1)*100,3)}%`}}/></div><b>{n}</b><small>جعبه {i+1}</small></div>)}</div></section>
  </div>;
}
function Stat({icon:Icon,label,value,note}) { return <div className="stat-card"><div className="stat-icon"><Icon size={19}/></div><span>{label}</span><strong>{value}</strong><small>{note}</small></div>; }
function Empty({title,text,action,actionText}) { return <div className="empty-state"><div className="big-icon"><BookOpen size={32}/></div><h2>{title}</h2><p>{text}</p><button className="primary" onClick={action}>{actionText}</button></div>; }
export default App;
