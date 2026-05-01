import { GoogleGenerativeAI } from "@google/generative-ai";
import { ENV } from "@/config/env";

const MODEL_NAME = "text-embedding-004";

export async function generateEmbedding(text: string): Promise<number[]> {
  if (!ENV.GEMINI_API_KEY) {
    return [];
  }

  try {
    const genAI = new GoogleGenerativeAI(ENV.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });
    const result = await model.embedContent(text);

    return result.embedding.values ?? [];
  } catch (error) {
    console.error("Gemini embedding generation failed:", error);
    return [];
  }
}
