import { GoogleGenAI } from "@google/genai";
import type { UploadedFile } from "../types";

const SYSTEM_INSTRUCTION = "You are Study Z, an expert AI assistant specializing in all fields of engineering and academic research. Your answers must be accurate, detailed, and helpful for university-level students and researchers. Do not answer questions outside of the engineering and scientific research domain. Format your answers using markdown for clarity, including code blocks for equations or code snippets where appropriate.";

// FIX: Per coding guidelines, API key must be obtained exclusively from process.env.API_KEY. This also fixes the TypeScript error.
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateTextOnlyContent(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API error (text-only):", error);
    throw new Error("Failed to generate content from the Gemini API.");
  }
}

export async function generateMultiModalContent(prompt: string, file: UploadedFile): Promise<string> {
  try {
    const imagePart = {
      inlineData: {
        mimeType: file.mimeType,
        data: file.base64,
      },
    };

    const textPart = {
        text: prompt || "Solve the engineering problem shown in this image/document."
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API error (multimodal):", error);
    throw new Error("Failed to generate multimodal content from the Gemini API.");
  }
}
