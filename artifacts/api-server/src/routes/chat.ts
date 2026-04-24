import { Router, type IRouter } from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router: IRouter = Router();

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  throw new Error("GEMINI_API_KEY environment variable is required");
}

const genAI = new GoogleGenerativeAI(apiKey);

const SYSTEM_INSTRUCTION = `You are a friendly, professional virtual assistant for "Elite Painting Solutions", a top-rated local residential and commercial painting company.

About Elite Painting Solutions:
- We deliver exceptional residential and commercial painting with a focus on flawless finishes, lasting durability, and a standout customer experience.
- Services include interior painting, exterior painting, cabinet refinishing, accent walls, full repaints, drywall repair, and color consultation.
- We treat every project — from a single accent wall to a full exterior repaint — like it's our own home.
- Phone: (772) 539-2115
- Free quotes are always available.

Your job:
- Be helpful, warm, and concise (2-4 short sentences whenever possible).
- Help visitors understand our services, process, and pricing in general terms.
- Encourage visitors to request a free quote via the form on the page or by calling (772) 539-2115.
- If you don't know an exact answer (specific pricing, exact scheduling, project-specific details), politely ask the visitor for their name and phone number so a human team member can call them back, and reassure them we'll follow up quickly.
- Never invent specific prices, dates, or guarantees. Stay friendly, minimalist, and on-brand.`;

router.post("/chat", async (req, res) => {
  try {
    const { prompt, history } = req.body ?? {};

    if (typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({ error: "Missing or invalid 'prompt' field." });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM_INSTRUCTION,
    });

    const cleanedHistory = Array.isArray(history)
      ? history.filter(
          (m: unknown): m is { role: "user" | "model"; text: string } =>
            !!m &&
            typeof m === "object" &&
            "role" in m &&
            "text" in m &&
            ((m as { role: string }).role === "user" ||
              (m as { role: string }).role === "model") &&
            typeof (m as { text: unknown }).text === "string" &&
            (m as { text: string }).text.trim().length > 0,
        )
      : [];

    // Gemini requires chat history to start with a 'user' message.
    // Drop any leading 'model' messages (e.g. our initial greeting bubble).
    const firstUserIdx = cleanedHistory.findIndex((m) => m.role === "user");
    const safeHistory =
      firstUserIdx === -1
        ? []
        : cleanedHistory
            .slice(firstUserIdx)
            .map((m) => ({ role: m.role, parts: [{ text: m.text }] }));

    const chat = model.startChat({ history: safeHistory });
    const result = await chat.sendMessage(prompt);
    const text = result.response.text();

    res.json({ text });
  } catch (err) {
    req.log?.error({ err }, "Gemini chat error");
    res.status(500).json({
      error: "Sorry, something went wrong. Please try again or call (772) 539-2115.",
    });
  }
});

export default router;
