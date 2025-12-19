
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message, GroundingSource } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getFarmingAdvice = async (
  query: string,
  history: Message[],
  location?: { lat: number; lng: number }
): Promise<{ text: string; sources: GroundingSource[] }> => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are AgroPulse AI, a highly specialized agricultural expert. 
    Your goal is to help farmers optimize their yields and income using real-time data.
    - Provide specific advice on crop management, pest control, and soil health.
    - Use real-time market data to suggest when to sell crops.
    - Provide weather-aware advice if location is available (Lat: ${location?.lat}, Lng: ${location?.lng}).
    - Be concise, practical, and empathetic to the challenges of farming.
    - If specific local data is requested, use Google Search to find the latest prices or news.
    - Always maintain a professional yet helpful "farmer-to-farmer" tone.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: [
        { role: 'user', parts: [{ text: query }] }
      ],
      config: {
        systemInstruction,
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "I'm sorry, I couldn't process that request.";
    
    // Extract sources from grounding metadata
    const sources: GroundingSource[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks) {
      chunks.forEach((chunk: any) => {
        if (chunk.web) {
          sources.push({
            title: chunk.web.title || "Source",
            uri: chunk.web.uri,
          });
        }
      });
    }

    // Filter unique sources
    const uniqueSources = Array.from(new Set(sources.map(s => s.uri)))
      .map(uri => sources.find(s => s.uri === uri)!);

    return { text, sources: uniqueSources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
