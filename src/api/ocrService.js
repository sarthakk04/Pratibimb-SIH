// api/ocrService.js

//React antive ML Kit OCR implementation
import TextRecognition from "@react-native-ml-kit/text-recognition";

export async function performOCR(imageUri) {
  try {
    console.log("Starting ML Kit OCR...");

    const result = await TextRecognition.recognize(imageUri);

    if (!result.blocks || result.blocks.length === 0) {
      return [];
    }

    const lines = result.blocks
      .map((block) => block.text)
      .filter((text) => text.trim().length > 0);

    console.log("ML Kit extracted lines:", lines);
    return lines;
  } catch (error) {
    console.error("ML Kit OCR error:", error);

    // Provide user-friendly error messages
    if (error.message.includes("permission")) {
      throw new Error("Camera permission required for OCR");
    } else if (error.message.includes("file")) {
      throw new Error("Invalid image file");
    } else {
      throw new Error(`OCR failed: ${error.message}`);
    }
  }
}
