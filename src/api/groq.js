// api/groq.js
import { GROQ_API_KEY } from "@env";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: "groq api key", // Replace with your actual key
  dangerouslyAllowBrowser: true,
});

// Function to identify the script/language of the text
export async function identifyScript(text) {
  try {
    const prompt = `Identify the script and language of the following text. 
    Choose from: Latin (English), Devanagari (Hindi), Bengali, Tamil, Telugu, Gujarati, Punjabi, Arabic, etc.
    Return ONLY the script name in this exact format: "Script: <script_name>"
    
    Text: "${text}"
    
    Script:`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.1-8b-instant",
      temperature: 0.1,
      max_completion_tokens: 50,
      top_p: 0.9,
      stream: false,
      stop: null,
    });

    const response = chatCompletion.choices[0]?.message?.content?.trim();
    console.log("Script identification response:", response);

    // Extract script name from response
    const scriptMatch = response.match(/Script:\s*(.+)/i);
    const identifiedScript = scriptMatch ? scriptMatch[1].trim() : "Unknown";

    return identifiedScript;
  } catch (error) {
    console.error("Script identification error:", error);
    throw new Error(`Script identification failed: ${error.message}`);
  }
}

// Function to transliterate text to Hindi/Devanagari
export async function transliterateToHindi(text) {
  try {
    const prompt = `Transliterate the following text to Hindi (Devanagari script). 
    Follow these rules strictly:
    1. Output ONLY the transliterated text in Devanagari
    2. No explanations, no additional text
    3. Preserve numbers and special characters as they are
    4. If the text is already in Devanagari, return it as is
    5. Use proper Hindi transliteration
    
    Text to transliterate: "${text}"
    
    Hindi Transliteration:`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.1-8b-instant",
      temperature: 0.1,
      max_completion_tokens: 1024,
      top_p: 0.9,
      stream: false,
      stop: null,
    });

    const transliteratedText =
      chatCompletion.choices[0]?.message?.content?.trim();

    if (!transliteratedText) {
      throw new Error("No transliteration received");
    }

    return transliteratedText;
  } catch (error) {
    console.error("Transliteration error:", error);
    throw new Error(`Transliteration failed: ${error.message}`);
  }
}
