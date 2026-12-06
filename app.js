
import React, { useState, useMemo } from "react";

const words = [
  { en: "Beautiful", uz: "Chiroyli", type: "Adjective" },
  { en: "Important", uz: "Muhim", type: "Adjective" },
  { en: "Improve", uz: "Yaxshilamoq", type: "Verb" },
  { en: "Knowledge", uz: "Bilim", type: "Noun" },
  { en: "Probably", uz: "Ehtimol", type: "Adverb" },
  { en: "Suggestion", uz: "Taklif", type: "Noun" },
  { en: "Remember", uz: "Eslamoq", type: "Verb" },
  { en: "Understand", uz: "Tushunmoq", type: "Verb" },
  { en: "Careful", uz: "Ehtiyotkor", type: "Adjective" },
  { en: "Opportunity", uz: "Imkoniyat", type: "Noun" },
  { en: "Difficult", uz: "Qiyin", type: "Adjective" },
  { en: "Decide", uz: "Qaror qilmoq", type: "Verb" },
  { en: "Journey", uz: "Sayohat", type: "Noun" },
  { en: "Believe", uz: "Ishonmoq", type: "Verb" },
  { en: "Achieve", uz: "Erishmoq", type: "Verb" },
];

const lessons = [
  {
    level: "A1",
    title: "Present Simple",
    desc: "Oddiy hozirgi zamon",
    info: "Odatlar va doimiy harakatlar uchun ishlatiladi.",
    formula: "I / You / We / They + V1",
    example: "I learn English every day.",
    translation: "Men har kuni ingliz tilini o‘rganaman."
  },
  {
    level: "A1",
    title: "Present Continuous",
    desc: "Hozirgi davomiy zamon",
    info: "Ayni paytda sodir bo‘layotgan ishlar uchun.",
    formula: "Subject + am / is / are + V-ing",
    example: "She is reading a book.",
    translation: "U kitob o‘qiyapti."
  },
  {
    level: "A1",
    title: "Past Simple",
    desc: "Oddiy o'tgan zamon",
    info: "O‘tmishda tugagan harakatlar uchun.",
    formula: "Subject + V2",
    example: "I watched a movie yesterday.",
    translation: "Men kecha kino ko‘rdim."
  },
  {
    level: "A1",
    title: "Future Simple",
    desc: "Kelasi oddiy zamon",
    info: "Kelajakdagi harakatlar uchun.",
    formula: "Subject + will + V1",
    example: "I will study tomorrow.",
    translation: "Men ertaga o‘qiyman."
  },
  {
    level: "A2",
    title: "Present Perfect",
    desc: "Hozirgi tugallangan zamon",
    info: "O‘tmishda sodir bo‘lgan va hozirga aloqasi bor ishlar.",
    formula: "Subject + have / has + V3",
    example: "I have finished my homework.",
    translation: "Men uy vazifamni tugatdim."
  },
  {
    level: "A2",
    title: "Modal verbs",
    desc: "Modal fe'llar",
    info: "Qobiliyat, ruxsat va majburiyatni bildiradi.",
    formula: "Subject + can / must / should + V1",
    example: "You should study every day.",
    translation: "Sen har kuni o‘qishing kerak."
  }
];

const questions = [
  {
    q: "She ___ to school every day.",
    options: ["go", "goes", "going"],
    answer: "goes",
    explain: "She bilan Present Simple da fe'lga -s qo‘shiladi."
  },
  {
    q: "I ___ English now.",
    options: ["study", "studied", "am studying"],
    answer: "am studying",
    explain: "Now hozirgi davomiy zamonni bildiradi."
  },
  {
    q: "They ___ football yesterday.",
    options: ["play", "played", "plays"],
    answer: "played",
    explain: "Yesterday o'tgan zamon belgisi."
  },
  {
    q: "He ___ swim.",
    options: ["can", "cans", "canning"],
    answer: "can",
    explain: "Can barcha shaxslar bilan bir xil ishlatiladi."
  },
  {
    q: "I ___ my homework tomorrow.",
    options: ["did", "will do", "does"],
    answer: "will do",
    explain: "Tomorrow kelasi zamonni bildiradi."
  }
];

const styles = {
  app: {
    minHeight: "100vh",
    background: "#0b1020",
    color: "#f5f7ff",
    fontFamily: "Arial, sans-serif",
    padding: "20px 16px 100px",
    boxSizing: "border-box"
  },
  card: {
    background: "#151e33",
    border: "1px solid #263653",
    borderRadius: 18,
    padding: 17,
    marginBottom: 13
  },
  button: {
    border: "none",
    borderRadius: 12,
    padding: "13px 16px",
    background: "#4778ff",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  },
  muted: { color: "#9eabc4", fontSize: 13 },
  heading: { fontSize: 23, margin: "8px 0" }
};

export default function App() {
  const [tab, setTab] = useState("home");
  const [level, setLevel] = useState("A1");
  const [search, setSearch] = useState("");
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState("");
  const [finished, setFinished] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [completed, setCompleted] = useState([]);

  const tg = window.Telegram?.WebApp;

  React.useEffect(() => {
    tg?.ready();
    tg?.expand();
  }, []);

  const filteredWords = useMemo(
    () => words.filter(w =>
      (w.en + " " + w.uz).toLowerCase().includes(search.toLowerCase())
    ),
    [search]
  );

  function speak(word) {
    if (!("speechSynthesis" in window)) {
      alert("Talaffuz ushbu qurilmada qo‘llab-quvvatlanmaydi.");
      return;
    }
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(word);
    speech.lang = "en-US";
    speech.rate = 0.85;
    window.speechSynthesis.speak(speech);
  }

  function answerQuiz(option) {
    if (answered) return;
    setChosen(option);
    setAnswered(true);
    if (option === questions[quizIndex].answer) {
      setScore(s => s + 1);
    }
  }

  function nextQuestion() {
    if (quizIndex + 1 >= questions.length) {
      setFinished(true);
    } else {
      setQuizIndex(i => i + 1);
      setChosen("");
      setAnswered(false);
    }
  }

  function restartQuiz() {
    setQuizIndex(0);
    setScore(0);
    setChosen("");
    setAnswered(false);
    setFinished(false);
  }

  function completeLesson(title) {
    setCompleted(old => old.includes(title) ? old : [...old, title]);
    setSelectedLesson(null);
  }

  const nav = [
    ["home", "🏠", "Bosh sahifa"],
    ["lessons", "📚", "Darslar"],
    ["vocabulary", "📖", "Lug‘at"],
    ["quiz", "🧠", "Test"]
  ];

  return (
    <div style={styles.app}>
      <header style={{ marginBottom: 24 }}>
        <div style={{ color: "#76a0ff", fontWeight: "bold", letterSpacing: 2 }}>
          ENGLISH AI
        </div>
        <h1 style={{ fontSize: 29, margin: "12px 0 5px" }}>
          Ingliz tilini o‘rgan! 🚀
        </h1>
        <p style={styles.muted}>Har kuni bir qadam oldinga.</p>
      </header>

      {tab === "home" && (
        <>
          <div style={{
            ...styles.card,
            background: "linear-gradient(135deg,#2349a6,#663bd0)",
            border: "none"
          }}>
            <div style={{ fontSize: 14 }}>Xush kelibsiz!</div>
            <h2 style={{ fontSize: 25 }}>Your English journey starts here.</h2>
            <p style={{ fontSize: 13 }}>Bugun yangi bilimlarni o‘rganishga tayyormisiz?</p>
            <button style={{ ...styles.button, background: "white", color: "#2449a8" }}
              onClick={() => setTab("lessons")}>
              Darslarni boshlash →
            </button>
          </div>

          <div style={styles.card}>
            <h3>📊 Sizning natijalaringiz</h3>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <h2 style={{ color: "#77a1ff" }}>{completed.length}</h2>
                <small style={styles.muted}>Tugatilgan dars</small>
              </div>
              <div>
                <h2 style={{ color: "#77a1ff" }}>{words.length}</h2>
                <small style={styles.muted}>Lug‘atdagi so‘zlar</small>
              </div>
            </div>
          </div>

          <h3>Tezkor bo‘limlar</h3>
          {nav.slice(1).map(item => (
            <div key={item[0]} style={styles.card}
              onClick={() => setTab(item[0])}>
              <span style={{ fontSize: 22 }}>{item[1]}</span>
              <b style={{ marginLeft: 12 }}>{item[2]}</b>
              <span style={{ float: "right" }}>→</span>
            </div>
          ))}
        </>
      )}

      {tab === "lessons" && (
        <>
          <h2 style={styles.heading}>📚 Darslar</h2>
          <p style={styles.muted}>O‘zingizga mos darajani tanlang.</p>
          <div style={{ display: "flex", gap: 10, margin: "18px 0" }}>
            {["A1", "A2"].map(l => (
              <button key={l} style={{
                ...styles.button,
                background: level === l ? "#4778ff" : "#25324c"
              }} onClick={() => setLevel(l)}>{l}</button>
            ))}
          </div>

          {selectedLesson ? (
            <div style={styles.card}>
              <button style={{ ...styles.button, background: "#25324c" }}
                onClick={() => setSelectedLesson(null)}>← Orqaga</button>
              <h2>{selectedLesson.title}</h2>
              <p style={styles.muted}>{selectedLesson.desc}</p>
              <p>{selectedLesson.info}</p>
              <h3>Formula</h3>
              <div style={{ background: "#0b1428", padding: 14, borderRadius: 10 }}>
                {selectedLesson.formula}
              </div>
              <h3>Misol</h3>
              <p style={{ color: "#8eb0ff" }}>{selectedLesson.example}</p>
              <p>{selectedLesson.translation}</p>
              <button style={styles.button}
                onClick={() => completeLesson(selectedLesson.title)}>
                Darsni tugatdim ✓
              </button>
            </div>
          ) : (
            lessons.filter(l => l.level === level).map(l => (
              <div key={l.title} style={styles.card}
                onClick={() => setSelectedLesson(l)}>
                <div style={{ color: "#82a5ff", fontSize: 12 }}>{l.level}</div>
                <h3>{l.title}</h3>
                <p style={styles.muted}>{l.desc}</p>
                <div style={{ color: "#82a5ff", fontSize: 13 }}>
                  {completed.includes(l.title) ? "✓ Tugatilgan" : "Darsni ochish →"}
                </div>
              </div>
            ))
          )}
        </>
      )}

      {tab === "vocabulary" && (
        <>
          <h2 style={styles.heading}>📖 Lug‘at</h2>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="So‘z qidirish..."
            style={{
              width: "100%", padding: 14, boxSizing: "border-box",
              background: "#151e33", color: "white",
              border: "1px solid #344565", borderRadius: 12,
              fontSize: 15, margin: "12px 0 18px"
            }}
          />
          <div style={styles.card}>
            <p style={styles.muted}>SO‘Z KARTOCHKASI</p>
            <h1 style={{ textAlign: "center", fontSize: 30 }}>
              {words[wordIndex].en}
            </h1>
            <p style={{ textAlign: "center", color: "#8baaff" }}>
              {showMeaning ? words[wordIndex].uz : "Tarjimani ko‘rish uchun bosing"}
            </p>
            <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
              <button style={styles.button} onClick={() => setShowMeaning(!showMeaning)}>
                {showMeaning ? "Yashirish" : "Tarjimasi"}
              </button>
              <button style={styles.button} onClick={() => speak(words[wordIndex].en)}>
                🔊 Eshitish
              </button>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
              <button style={{ ...styles.button, background: "#25324c" }}
                onClick={() => { setWordIndex(i => (i - 1 + words.length) % words.length); setShowMeaning(false); }}>
                ← Oldingi
              </button>
              <button style={styles.button}
                onClick={() => { setWordIndex(i => (i + 1) % words.length); setShowMeaning(false); }}>
                Keyingi →
              </button>
            </div>
          </div>
          <h3>🔎 Barcha so‘zlar ({filteredWords.length})</h3>
          {filteredWords.map(w => (
            <div key={w.en} style={{
              ...styles.card,
              display: "flex", justifyContent: "space-between", alignItems: "center"
            }}>
              <div>
                <b>{w.en}</b>
                <div style={styles.muted}>{w.uz} · {w.type}</div>
              </div>
              <button style={{ ...styles.button, padding: 9 }}
                onClick={() => speak(w.en)}>🔊</button>
            </div>
          ))}
        </>
      )}

      {tab === "quiz" && (
        <>
          <h2 style={styles.heading}>🧠 Bilimingizni sinang</h2>
          {finished ? (
            <div style={styles.card}>
              <h2>🎉 Test tugadi!</h2>
              <h1 style={{ color: "#80a5ff", fontSize: 40 }}>
                {score}/{questions.length}
              </h1>
              <p>Sizning natijangiz</p>
              <button style={styles.button} onClick={restartQuiz}>Qayta boshlash</button>
            </div>
          ) : (
            <div style={styles.card}>
              <p style={styles.muted}>
                Savol {quizIndex + 1} / {questions.length}
              </p>
              <div style={{ height: 6, background: "#263653", borderRadius: 10 }}>
                <div style={{
                  height: 6, width: `${(quizIndex + 1) / questions.length * 100}%`,
                  background: "#5686ff", borderRadius: 10
                }} />
              </div>
              <h2 style={{ margin: "25px 0" }}>{questions[quizIndex].q}</h2>
              {questions[quizIndex].options.map(option => (
                <button key={option} onClick={() => answerQuiz(option)}
                  style={{
                    display: "block", width: "100%", marginBottom: 10,
                    padding: 15, borderRadius: 12, cursor: "pointer",
                    textAlign: "left", fontSize: 16,
                    color: "white",
                    border: "1px solid #344565",
                    background: answered && option === questions[quizIndex].answer
                      ? "#176b48"
                      : answered && option === chosen ? "#8b3030" : "#202c44"
                  }}>
                  {option}
                </button>
              ))}
              {answered && (
                <>
                  <p style={{ color: chosen === questions[quizIndex].answer ? "#62dfa1" : "#ff9a9a" }}>
                    {chosen === questions[quizIndex].answer ? "To‘g‘ri! ✓" : "Noto‘g‘ri!"}
                  </p>
                  <p style={styles.muted}>{questions[quizIndex].explain}</p>
                  <button style={styles.button} onClick={nextQuestion}>
                    {quizIndex === questions.length - 1 ? "Natijani ko‘rish" : "Keyingi savol →"}
                  </button>
                </>
              )}
            </div>
          )}
        </>
      )}

      <nav style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: "#111a2d", borderTop: "1px solid #263653",
        display: "flex", justifyContent: "space-around",
        padding: "10px 3px calc(10px + env(safe-area-inset-bottom))",
        zIndex: 10
      }}>
        {nav.map(item => (
          <button key={item[0]} onClick={() => {
            setTab(item[0]);
            setSelectedLesson(null);
          }} style={{
            background: "transparent", border: "none",
            color: tab === item[0] ? "#83a7ff" : "#9eabc4",
            display: "flex", flexDirection: "column",
            alignItems: "center", gap: 4, fontSize: 11
          }}>
            <span style={{ fontSize: 20 }}>{item[1]}</span>
            {item[2]}
          </button>
        ))}
      </nav>
    </div>
  );
}
