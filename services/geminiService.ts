
import { GoogleGenAI, Type } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getEcoAdvice = async (history: ChatMessage[], message: string) => {
  const chat = ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [
      { role: 'user', parts: [{ text: "Kamu adalah 'EcoBot', asisten ramah lingkungan yang membantu siswa belajar tentang alam. Gunakan bahasa yang ceria, mudah dimengerti anak sekolah, dan penuh semangat." }] },
      ...history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      })),
      { role: 'user', parts: [{ text: message }] }
    ],
  });

  const response = await chat;
  return response.text;
};

export const generateMissions = async () => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: "Hasilkan 4 misi lingkungan harian untuk siswa SD/SMP. Berikan dalam format JSON.",
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            points: { type: Type.NUMBER },
            category: { type: Type.STRING, enum: ['Waste', 'Water', 'Energy', 'Plants'] },
            icon: { type: Type.STRING, description: "Emoji representation" }
          },
          required: ["id", "title", "description", "points", "category", "icon"]
        }
      }
    }
  });

  return JSON.parse(response.text || "[]");
};
