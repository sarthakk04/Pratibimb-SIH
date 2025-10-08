// api/tesseractOcr.js
import Tesseract from "tesseract.js";

// Indian language codes for Tesseract
const INDIAN_LANGUAGES = "hin+ben+tam+tel+mar+guj+kan+mal+pan+eng";

export async function ocrWithTesseract(base64) {
  try {
    console.log("Starting Tesseract OCR for Indian languages...");

    const {
      data: { text, confidence },
    } = await Tesseract.recognize(
      `data:image/jpeg;base64,${base64}`,
      INDIAN_LANGUAGES, // All Indian languages + English
      {
        logger: (m) => {
          if (m.status === "recognizing text") {
            console.log(`OCR Progress: ${Math.round(m.progress * 100)}%`);
          }
        },
      }
    );

    const lines = text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    console.log("Tesseract extracted lines:", lines);
    console.log("Confidence:", confidence);

    return {
      lines: lines,
      fullText: text,
      confidence: confidence,
    };
  } catch (error) {
    console.error("Tesseract OCR error:", error);
    throw new Error(`OCR failed: ${error.message}`);
  }
}

// For specific language support
export async function ocrWithTesseractMultiLang(
  base64,
  language = INDIAN_LANGUAGES
) {
  try {
    console.log(`Starting Tesseract OCR with language: ${language}`);

    const {
      data: { text, confidence },
    } = await Tesseract.recognize(
      `data:image/jpeg;base64,${base64}`,
      language,
      {
        logger: (m) => console.log(m),
      }
    );

    const lines = text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    return {
      lines: lines,
      fullText: text,
      confidence: confidence,
    };
  } catch (error) {
    console.error("Tesseract OCR error:", error);
    throw new Error(`OCR failed: ${error.message}`);
  }
}
