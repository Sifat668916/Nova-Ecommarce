import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const chatWithAI = async (messages) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: messages,
      config: {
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
        Always be polite and helpful.`,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Service Error:", error);
    return "Oops! I encountered an error. Please try again later. 😅";
  }
};
