import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini API client
// We use process.env.API_KEY as mandated by the system instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSunoPrompt = async (userMood: string, userDescription?: string): Promise<{ prompt: string, title: string, tags: string }> => {
  try {
    const model = "gemini-2.5-flash";
    
    const systemInstruction = `
      You are an expert music producer and prompt engineer for an AI music generation tool like Suno.
      Your goal is to take a user's mood and optional description and convert it into a highly optimized prompt for music generation.
      
      Return a JSON object with:
      1. 'prompt': A detailed description (genre, instruments, tempo, vibe) under 200 chars.
      2. 'title': A creative, short title for the song.
      3. 'tags': A comma-separated string of style tags (e.g., "pop, upbeat, female vocals").
    `;

    const userMessage = `User Mood: ${userMood}. ${userDescription ? `Additional Context: ${userDescription}` : ''}`;

    const response = await ai.models.generateContent({
      model: model,
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text);

  } catch (error) {
    console.error("Error generating prompt with Gemini:", error);
    // Fallback if API fails
    return {
      prompt: `${userMood} style music, high quality`,
      title: `My ${userMood} Song`,
      tags: `${userMood}, instrumental`
    };
  }
};
