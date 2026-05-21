import Exa from "exa-js";
import { createGoogleGenerativeAI } from '@ai-sdk/google';

const EXA_KEY = process.env.EXA_API_KEY;
const GEMINI_KEY = process.env.GEMINI_API_KEY;

if (!EXA_KEY) {
  throw new Error('Missing EXA_API_KEY environment variable.');
}

// =========================================================================
// 1. Exa Search Engine
// =========================================================================
export const exaClient = new Exa(EXA_KEY);

// =========================================================================
// 2. Google Gemini AI SDK Provider
// =========================================================================
export const googleProvider = createGoogleGenerativeAI({
  apiKey: GEMINI_KEY || "",
});