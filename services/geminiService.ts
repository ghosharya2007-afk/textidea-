
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function evaluateIdea(title: string, description: string, sector: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Evaluate the following idea for a potential institution or investor.
      
      Idea Title: ${title}
      Sector: ${sector}
      Description: ${description}`,
      config: {
        systemInstruction: "You are a professional innovation consultant. Provide a structured evaluation in two parts: a detailed text summary and a numerical 'Impact Score' between 0 and 100 based on feasibility, scalability, and societal impact.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "Professional SWOT analysis and feasibility summary." },
            impactScore: { type: Type.NUMBER, description: "A score from 0 to 100 representing the idea's potential." }
          },
          required: ["summary", "impactScore"]
        }
      }
    });

    const result = JSON.parse(response.text);
    return result as { summary: string; impactScore: number };
  } catch (error) {
    console.error("Error evaluating idea with Gemini:", error);
    return { summary: "Evaluation unavailable at this time.", impactScore: 50 };
  }
}
