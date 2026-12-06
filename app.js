

const tg = window.Telegram?.WebApp;
tg?.ready();
tg?.expand();

function showPage(page) {
  document.querySelectorAll(".page").forEach(item => {
    item.classList.add("hidden");
  });

  document.getElementById(page).classList.remove("hidden");
}

const lessons = {
  present: {
    title: "Present Simple",
    rule: "Odatlar va doimiy ishlar uchun ishlatiladi.",
    formula: "I / You / We / They + V1\nHe / She / It + V(s/es)",
    examples: [
      "I play football. — Men futbol o‘ynayman.",
      "She reads books. — U kitob o‘qiydi.",
      "They go to school. — Ular maktabga boradi."
    ],
    test: [
      {q:"She ___ to school.", a:["go","goes","going"], correct:1},
      {q:"I ___ English.", a:["study","studies","studying"], correct:0},
      {q:"He ___ football.", a:["play","plays","playing"], correct:1}
    ]
  },

  tobe: {
    title: "To be: am / is / are",
    rule: "To be — bo‘lmoq fe’li. Shaxsga qarab o‘zgaradi.",
    formula: "I am\nHe / She / It is\nYou / We / They are",
    examples: [
      "I am a student. — Men o‘quvchiman.",
      "She is happy. — U xursand.",
      "They are friends. — Ular do‘stlar."
    ],
    test: [
      {q:"I ___ a student.", a:["am","is","are"], correct:0},
      {q:"He ___ happy.", a:["am","is","are"], correct:1},
      {q:"They ___ friends.", a:["am","is","are"], correct:2}
    ]
  },

  continuous: {
    title: "Present Continuous",
    rule: "Hozir sodir bo‘layotgan ish-harakat uchun ishlatiladi.",
    formula: "Subject + am / is / are + V-ing",
    examples: [
      "I am reading. — Men o‘qiyapman.",
      "She is cooking. — U ovqat pishiryapti.",
      "They are playing. — Ular o‘ynashyapti."
    ],
    test: [
      {q:"I ___ reading.", a:["am","is","are"], correct:0},
      {q:"She ___ cooking.", a:["am","is","are"], correct:1},
      {q:"They are ___.", a:["play","plays","playing"], correct:2}
    ]
  },

  past: {
    title: "Past Simple",
    rule: "O‘tmishda tugagan ish-harakat uchun ishlatiladi.",
    formula: "Subject + V2",
    examples: [
      "I played football. — Men futbol o‘ynadim.",
      "She went home. — U uyga ketdi.",
      "We watched TV. — Biz televizor ko‘rdik."
    ],
    test: [
      {q:"Yesterday I ___ football.", a:["play","played","playing"], correct:1},
      {q:"She ___ home.", a:["go","went","goes"], correct:1},
      {q:"We ___ TV.", a:["watch","watched","watching"], correct:1}
    ]
  }
};

function openLesson(id) {
  const lesson = lessons[id];
  const box = document.getElementById("lessonContent");

  box.innerHTML = `
    <h2>${lesson.title}</h2>
    <h3>📘 Qoida</h3>
    <p>${lesson.rule}</p>
    <h3>📐 Formula</h3>
    <pre>${lesson.formula}</pre>
    <h3>💡 Misollar</h3>
    ${lesson.examples.map(x => `<p>${x}</p>`).join("")}
    <h3>📝 Test</h3>
    <div id="testArea"></div>
    <button onclick="checkTest('${id}')">Natijani tekshirish</button>
    <p id="result"></p>
  `;

  lesson.test.forEach((item, i) => {
    document.getElementById("testArea").innerHTML += `
      <p><b>${i+1}. ${item.q}</b></p>
      ${item.a.map((answer, j) => `
        <label style="display:block;margin:8px">
          <input type="radio" name="q${i}" value="${j}">
          ${answer}
        </label>
      `).join("")}
    `;
  });

  box.scrollIntoView({behavior:"smooth"});
}

function checkTest(id) {
  const lesson = lessons[id];
  let score = 0;

  lesson.test.forEach((item, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected && Number(selected.value) === item.correct) {
      score++;
    }
  });

  document.getElementById("result").textContent =
    `Natijangiz: ${score}/${lesson.test.length}`;
}
