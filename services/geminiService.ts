
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getHairAdvice = async (userPrompt: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: userPrompt,
    config: {
      systemInstruction: `You are an elite hair consultant at LuxAura, a luxury salon. 
      You provide professional, avant-garde, and personalized advice on hairstyles, colors, and treatments.
      Keep your tone high-end, inspiring, and concise. 
      Recommend at least one of our signature services: Precision Cut, Balayage Artistry, or Silk Press.`,
      temperature: 0.8,
    }
  });
  return response.text;
};

export const analyzeFaceShape = async (imageBase64: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [
      {
        inlineData: {
          mimeType: 'image/jpeg',
          data: imageBase64
        }
      },
      {
        text: "Analyze this face shape and recommend 3 high-fashion hairstyles that would suit it perfectly. Mention why each style works for this shape."
      }
    ]
  });
  return response.text;
};
