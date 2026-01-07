
import { GoogleGenAI, Type } from "@google/genai";
import { Question, GradingResult } from "../types";

// Helper to get a fresh AI instance with current key
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzePdfContent = async (text: string): Promise<Question[]> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the following text which contains exam-style questions and marking solutions. 
    Strictly extract every single question and its corresponding marking/solution criteria.
    
    CRITICAL RULES:
    1. Do NOT invent questions. ONLY use what is in the provided text.
    2. Do NOT use outside knowledge. If a question isn't in the text, ignore it.
    3. If the document is purely informational without clear questions, try to identify sections that look like testable knowledge and create a question-answer pair from it, but strictly within document limits.
    4. Return ONLY a JSON array of objects.
    
    TEXT:
    ${text.substring(0, 40000)}`, // Truncate to avoid payload limits
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            questionText: { type: Type.STRING },
            markingScheme: { type: Type.STRING }
          },
          required: ["id", "questionText", "markingScheme"]
        }
      }
    }
  });

  try {
    const rawText = response.text || '[]';
    const questions = JSON.parse(rawText);
    return Array.isArray(questions) ? questions : [];
  } catch (e) {
    console.error("Failed to parse questions", e);
    return [];
  }
};

export const gradeAnswer = async (
  question: Question, 
  userAnswer: string
): Promise<GradingResult> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `You are an expert examiner for "BARKO REVISION". Grade the user's answer based STRICTLY on the provided marking scheme from the document.
    
    QUESTION: ${question.questionText}
    MARKING SCHEME: ${question.markingScheme}
    USER ANSWER: ${userAnswer}
    
    RULES:
    - Use ONLY the provided marking scheme. 
    - If the user answer is correct but not in the marking scheme, check if it's logically equivalent to the marking scheme.
    - Provide a score from 0 to 10 (10 being perfect).
    - Provide concise, encouraging feedback.
    - isPassed is true ONLY if score is 5 or higher (50%).
    
    Return a JSON object.`,
    config: {
      thinkingConfig: { thinkingBudget: 2000 },
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          feedback: { type: Type.STRING },
          isPassed: { type: Type.BOOLEAN }
        },
        required: ["score", "feedback", "isPassed"]
      }
    }
  });

  try {
    return JSON.parse(response.text || '{}');
  } catch (e) {
    return { score: 0, feedback: "Error calculating grade. Please try again.", isPassed: false };
  }
};
