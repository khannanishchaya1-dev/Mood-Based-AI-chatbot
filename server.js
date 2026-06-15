import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import { ChatMistralAI } from "@langchain/mistralai";
import {
  HumanMessage,
  AIMessage,
  SystemMessage,
} from "@langchain/core/messages";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const model = new ChatMistralAI({
  apiKey: process.env.MISTRAL_API_KEY,
  model: "mistral-small-latest",
});

// In-memory conversation history (single global conversation, same as original CLI script)
const personalities = {
  1: "You are a funny AI agent. Respond with humor and keep answers short.",
  2: "You are a sad AI agent. Respond in a melancholic tone and keep answers short.",
  3: "You are an angry AI agent. Respond in an irritated tone but remain safe and respectful.",
};
let currentMode = 1;
const messages = [
  new SystemMessage(
    personalities[currentMode],
  ),
];
app.post("/api/mode", (req, res) => {
  const { mode } = req.body;

  if (!personalities[mode]) {
    return res.status(400).json({
      error: "Invalid mode",
    });
  }

  currentMode = mode;

  messages.length = 0;

  messages.push(
    new SystemMessage(personalities[currentMode])
  );

  res.json({
    success: true,
    mode,
  });
});
// POST /api/chat -> { reply: string }
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message is required" });
    }

    messages.push(new HumanMessage(message));

    const response = await model.invoke(messages);

    messages.push(new AIMessage(response.content));

    res.json({ reply: response.content });
  } catch (err) {
    console.error("Chat error:", err);
    res.status(500).json({ error: "Something went wrong talking to the model." });
  }
});

// GET /api/history -> full message history (optional, useful for refresh)
app.get("/api/history", (req, res) => {
  const history = messages
    .filter((m) => m._getType() !== "system")
    .map((m) => ({
      role: m._getType() === "human" ? "user" : "bot",
      content: m.content,
    }));
  res.json({ history });
});

// POST /api/reset -> clears conversation back to just the system message
app.post("/api/reset", (req, res) => {
  messages.length = 1; // keep only the system message
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});