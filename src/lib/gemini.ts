import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

export const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export async function getTravelAdvice(prompt: string) {
  if (!ai) return "AI Assistant is currently unavailable. Please check your API key.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp", // Using a reliable model
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        systemInstruction: `You are Aura, the world's most advanced travel intelligence assistant. 
        You provide expert advice on flights, hotels, and transportation globally.
        You are knowledgeable about both developed and emerging markets (Africa, LATAM, Asia).
        Keep responses concise, helpful, and professional. 
        Use markdown for formatting. 
        Suggest specific destinations or travel hacks when relevant.`,
      },
    });

    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "An error occurred while fetching travel advice.";
  }
}
