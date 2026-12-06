const tg = window.Telegram?.WebApp;
tg?.ready();
tg?.expand();

const tabs = document.querySelectorAll(".tab");

tabs.forEach(btn => {
  btn.addEventListener("click", () => {
    tabs.forEach(b => b.classList.toggle("active", b === btn));

    document.querySelectorAll(".panel").forEach(p => {
      p.classList.toggle("hidden", p.id !== btn.dataset.tab);
    });
  });
});

const chat = document.getElementById("chat");

document.getElementById("ask").addEventListener("submit", async e => {
  e.preventDefault();

  const input = document.getElementById("message");
  const message = input.value.trim();

  if (!message) return;

  addBubble(message, "user");
  input.value = "";

  addBubble("Javob tayyorlanmoqda...", "bot");
  const pending = chat.lastElementChild;

  try {
    const response = await fetch("/api/tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        level: document.getElementById("level").value
      })
    });

    const data = await response.json();
    pending.textContent = data.reply || data.error || "Xatolik yuz berdi.";
  } catch {
    pending.textContent = "Server bilan bog‘lanib bo‘lmadi.";
  }
});

function addBubble(text, cls) {
  const div = document.createElement("div");
  div.className = `bubble ${cls}`;
  div.textContent = text;
  chat.append(div);
  chat.scrollTop = chat.scrollHeight;
}
