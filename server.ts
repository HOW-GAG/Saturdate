import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

let ai: GoogleGenAI | null = null;
function getAI() {
  if (!ai) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return ai;
}

app.post("/api/reaction", async (req, res) => {
  try {
    const aiClient = getAI();
    const { question, answer } = req.body;

    const prompt = `The user is planning a Saturday date. They were asked: "${question}"
They chose: "${answer}"
Write ONE short, fun, slightly teasing but sweet reaction (max 2 sentences).
Filipino-English mix (Taglish) is great. No emoji overload. Keep it natural and personal.`;

    const response = await aiClient.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
      config: {
        maxOutputTokens: 80,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    if (error.status !== 429 && !error.message?.includes('429')) {
      console.error("Reaction generation error:", error.message || error);
    }
    res.json({ text: "Oki doki! Ayan napili mo ah. 👀" });
  }
});

app.post("/api/summary", async (req, res) => {
  try {
    const aiClient = getAI();
    const { mall, food, dessert, time, snacks } = req.body;

    const prompt = `A couple is planning a Saturday date to watch Colony. Here are their plans:
Mall: ${mall}, Food: ${food}, Dessert: ${dessert}, Movie time: ${time}, Snacks: ${snacks}
Write a short, sweet, slightly witty closing message (3–4 sentences max).
Taglish is welcome. Address her as "babe". Don't be cheesy. Be genuine and fun.`;

    const response = await aiClient.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
      config: {
        maxOutputTokens: 150,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    if (error.status !== 429 && !error.message?.includes('429')) {
      console.error("Summary generation error:", error.message || error);
    }
    res.json({ text: "See you on Saturday! Me Excited for our Saturdate! 💖" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
