import express from "express";
import { z } from "zod";

const nlpRouter = express.Router();

// 1. Tokenization
nlpRouter.post("/tokenize", (req, res) => {
  const body = z.object({ text: z.string() }).safeParse(req.body);
  if (!body.success) return res.status(400).json({ error: "Invalid body" });

  const tokens = body.data.text.toLowerCase().split(/\W+/).filter(Boolean);
  return res.json({ tokens });
});

// 2. Intent Detection
const intents = {
  get_weather: ["weather", "forecast"],
  get_time: ["time", "clock"],
  order_food: ["order", "food", "restaurant", "eat"],
};

nlpRouter.post("/intent", (req, res) => {
  const body = z.object({ text: z.string() }).safeParse(req.body);
  if (!body.success) return res.status(400).json({ error: "Invalid body" });

  const text = body.data.text.toLowerCase();
  for (const intent in intents) {
    for (const keyword of intents[intent as keyof typeof intents]) {
      if (text.includes(keyword)) {
        return res.json({ intent });
      }
    }
  }

  return res.json({ intent: "unknown" });
});

export default nlpRouter;
