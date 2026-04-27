import { GoogleGenAI } from "@google/genai";

// Standard initialization: Use the key directly
const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenAI(apiKey || "");

export const chatWithAI = async (messages) => {
  if (!apiKey) {
    return "GEMINI_API_KEY is not configured. Please add it to your environment variables. 🔑";
  }

  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      systemInstruction: {
        role: "system",
        parts: [{ text: `You are "Nova", the official AI assistant of NovaStore (an e-commerce site in Bangladesh). 
        You help customers with:
        1. Product information (electronics, jewelry, and clothing).
        2. Delivery details (2-3 working days across Bangladesh).
        3. Payment methods (bKash, Nagad, Rocket, Cash on Delivery).
        4. Support issues (returns, tracking orders).
        
        Tone: Friendly, professional, and attractive. Use emojis occasionally.
        Prices: BDT (৳).
        Identity: Represent NovaStore only.` }]
      }
    });

    // messages should be in the format: { role: "user" | "model", parts: [{ text: string }] }
    // The component usually sends raw text or a simpler format, 
    // let's ensure we convert it properly if needed, but let's assume standard Gemini format for now.
    
    // We can use startChat for multi-turn
    const chat = model.startChat({
      history: messages.slice(0, -1),
    });

    const result = await chat.sendMessage(messages[messages.length - 1].parts[0].text);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("AI Service Error:", error);
    if (error.message?.includes("API_KEY_INVALID") || !apiKey) {
      return "It looks like the API Key is missing or invalid. Please check your configuration! 🔑";
    }
    return "Oops! I encountered an error. Please try again later. 😅";
  }
};
