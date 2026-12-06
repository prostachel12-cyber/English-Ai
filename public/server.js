import express from "express";
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/api/progress", (req, res) => {
  try {
    const file = "progress.json";
    res.json(fs.existsSync(file)
      ? JSON.parse(fs.readFileSync(file, "utf8"))
      : {});
  } catch {
    res.json({});
  }
});

app.post("/api/progress", (req, res) => {
  fs.writeFileSync("progress.json", JSON.stringify(req.body));
  res.json({ ok: true });
});

app.post("/api/tutor", async (req, res) => {
  const { message, level = "A1" } = req.body;

  if (!process.env.OPENAI_API_KEY) {
    return res.json({
      reply: "AI ustozni ishga tushirish uchun API kalit kerak."
    });
  }

  try {
    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          instructions: `You are a friendly English teacher. Student level: ${level}. Explain in simple Uzbek.`,
          input: message
        })
      }
    );

    const data = await response.json();
    res.json({ reply: data.output_text || "Javob olinmadi." });
  } catch {
    res.status(500).json({ error: "Xatolik yuz berdi." });
  }
});

app.listen(PORT, () => {
  console.log(`English AI started on ${PORT}`);
});
