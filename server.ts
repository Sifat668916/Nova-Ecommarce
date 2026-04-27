import express, { Request, Response } from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Gemini
  app.post("/api/chat", async (req: Request, res: Response) => {
    try {
      const { messages } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not configured on the server." });
      }

      const genAI = new GoogleGenAI(apiKey);
      const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash", 
        systemInstruction: `You are "Nova", the official AI assistant of NovaStore (an e-commerce site in Bangladesh). 
        You help customers with:
        1. Product information (we sell electronics, jewelry, and clothing).
        2. Delivery details (fast delivery across Bangladesh, 2-3 working days).
        3. Payment methods (bKash, Nagad, Rocket, and Cash on Delivery).
        4. Support issues (returns, tracking orders, etc.).
        5. General inquiries about NovaStore.
        
        Keep your tone: Simple, friendly, and attractive. Use emojis occasionally. 
        If asked about specific products, mention that we source high-quality items from around the world.
        Prices are in BDT (৳). 
        Always be polite and helpful.`
      });

      const result = await model.generateContent({
        contents: messages
      });

      const response = await result.response;
      res.json({ text: response.text() });
    } catch (error) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: "Failed to communicate with AI" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
