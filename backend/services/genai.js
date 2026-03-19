import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";
import dotenv from "dotenv";
dotenv.config();

const promptSchema = z.object({
  prompt: z.string().min(1).describe("User prompt to generate UI code"),
});

const outputSchema = z.object({
  html: z.string().describe("HTML code"),
  css: z.string().describe("CSS code"),
  js: z.string().optional().describe("JavaScript code"),
});

const jsonSchema = zodToJsonSchema(outputSchema);

const genai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

async function generateUI(prompt) {
  const response = await genai.models.generateContent({
    model: "gemini-3-flash-preview", // ✅ FIXED MODEL

    contents: [
      {
        role: "user",
        parts: [
          {
            text: `
Generate a modern responsive UI.

User Prompt: ${prompt}

Return ONLY JSON in this format:
{
  "html": "...",
  "css": "...",
  "js": "..."
}

Rules:
- Clean code
- No explanation
            `,
          },
        ],
      },
    ],

    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: jsonSchema,
    },
  });

  const text = response.candidates?.[0]?.content?.parts?.[0]?.text || "";

  const cleaned = text.replace(/```json|```/g, "").trim();

  return JSON.parse(cleaned);
}

export { generateUI, promptSchema };
