
import { GoogleGenAI } from "@google/genai";

// Using the Pro model for deep academic reasoning
const MODEL_NAME = 'gemini-3-pro-preview';
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAcademicAssistance = async (prompt: string, context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `User Context: ${context}\n\nQuery: ${prompt}`,
      config: {
        systemInstruction: `You are BAATE AI PRO, the central intelligence of a high-end university platform. 
        Your goal is to be a world-class academic mentor. 
        1. Provide structured, detailed answers using Markdown.
        2. Use LaTeX for mathematical equations.
        3. Break down complex topics into 'Core Concept', 'Deep Dive', and 'Practice Application'.
        4. Be supportive but intellectually rigorous. 
        5. If asked to summarize, provide a concise 'Executive Summary' followed by detailed bullet points.`,
        temperature: 0.7,
        thinkingConfig: { thinkingBudget: 4000 }
      }
    });
    return response.text || "I was unable to process the neural link. Please try again.";
  } catch (error) {
    console.error("Gemini Pro Error:", error);
    return "The BAATE Academic Core is currently over-taxed. Please try a simpler query or wait a moment.";
  }
};

export const summarizeDiscussion = async (posts: any[]) => {
  try {
    const content = posts.map(p => `${p.authorName}: ${p.content}`).join("\n");
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Summarize this academic discussion with high fidelity: \n\n${content}`,
      config: {
        systemInstruction: "Identify the consensus, the primary question, and the key takeaway of this conversation.",
      }
    });
    return response.text || "Summary compilation failed.";
  } catch (error) {
    return "The summarization engine is temporarily offline.";
  }
};
