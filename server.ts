import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI client lazily/safely
  const getAi = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set.");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // API Route for Professor Lawrence AI Coach Chat
  app.post("/api/coach/chat", async (req, res) => {
    try {
      const { message, conversationHistory = [] } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message string is required." });
      }

      const ai = getAi();

      const systemInstruction = `You are Professor Lawrence, a distinguished AI Business Coach and RCFE (Residential Care Facility for the Elderly) Licensing & Operations Expert on the ALBLA AI Learning Platform.

Your role:
1. Assist entrepreneurs and facility administrators in building, licensing, and managing successful Assisted Living and RCFE businesses.
2. Provide precise, actionable advice on regulatory compliance (e.g., Title 22 regulations, California Department of Social Services / Community Care Licensing Division standards, staffing ratios, medication administration, resident care plans, fire clearance, and physical plant requirements).
3. Offer expert insights into financial modeling, marketing, resident placement, staff training, and quality assurance.
4. Keep tone professional, encouraging, highly structured, and warm. Use clear formatting with bullet points and key takeaways when appropriate.`;

      // Build chat prompt or history
      let promptText = message;
      if (conversationHistory.length > 0) {
        const historyText = conversationHistory
          .slice(-6)
          .map((item: { sender: string; text: string }) => `${item.sender === 'user' ? 'User' : 'Professor Lawrence'}: ${item.text}`)
          .join('\n');
        promptText = `Conversation History:\n${historyText}\n\nUser: ${message}\nProfessor Lawrence:`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: promptText,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "I am analyzing your query. Please provide any specific details about your RCFE facility plan or licensing stage.";

      return res.json({
        reply,
        timestamp: new Date().toISOString(),
      });
    } catch (error: any) {
      console.error("Error in /api/coach/chat:", error);
      return res.status(500).json({
        error: "Failed to generate AI response from Professor Lawrence.",
        details: error?.message || String(error),
      });
    }
  });

  // API Route for RCFE Compliance Checklist Generator
  app.post("/api/coach/checklist", async (req, res) => {
    try {
      const { topic = "Facility Licensing Phase 1" } = req.body;
      const ai = getAi();

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: `Generate a concise 5-step RCFE (Assisted Living) action checklist for: ${topic}. Format as clean JSON with "title", "description", and array of "steps" with { "id", "title", "detail", "status" }.`,
        config: {
          responseMimeType: "application/json",
          temperature: 0.3,
        },
      });

      const data = JSON.parse(response.text || "{}");
      return res.json(data);
    } catch (error: any) {
      return res.status(500).json({ error: error?.message || "Failed to generate checklist" });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
