
import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getPairingRecommendation = async (userQuery: string) => {
  const menuContext = MENU_ITEMS.map(item => `${item.name} (${item.category}): ${item.description}`).join('\n');
  
  const prompt = `
    You are the friendly AI assistant for "Snowa Cafe", a Korean cafe specializing in Bingsu (shaved ice) and Korean snacks.
    
    Our Menu:
    ${menuContext}
    
    User Question: ${userQuery}
    
    Please provide a warm, concise recommendation based on our menu. Suggest perfect pairings (e.g., if they want something spicy like Tteokbokki, suggest a cooling Mango Bingsu). Use a polite and enthusiastic tone. Keep it under 100 words.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "I'm sorry, I couldn't find a recommendation right now. Try our Mango Bingsu!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having a little brain freeze! Try asking about our popular Kimbap and Bingsu pairings.";
  }
};
