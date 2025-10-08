  /**
   * Fixed OCR client using OCR.Space
   */

  const OCR_API_KEY = "K82736675188967"; // Free test key

  export async function ocrFromBase64(base64) {
    try {
      console.log("Starting OCR process...");

      // Remove any existing data URI prefix if present
      let cleanBase64 = base64;
      if (base64.includes("base64,")) {
        cleanBase64 = base64.split("base64,")[1];
      }

      // Create the proper data URI format that OCR.Space expects
      const base64WithPrefix = `data:image/jpeg;base64,${cleanBase64}`;

      const formData = new FormData();
      formData.append("base64Image", base64WithPrefix);
      formData.append("apikey", OCR_API_KEY);
      formData.append("language", "eng");
      formData.append("isOverlayRequired", "false");
      formData.append("OCREngine", "2");
      formData.append("scale", "true");

      console.log("Sending request to OCR.Space...");

      const response = await fetch("https://api.ocr.space/parse/image", {
        method: "POST",
        body: formData,
      });

      console.log("Response status:", response.status);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("OCR Response:", JSON.stringify(result, null, 2));

      if (result.IsErroredOnProcessing) {
        console.warn("OCR API Error:", result.ErrorMessage);
        throw new Error(
          Array.isArray(result.ErrorMessage)
            ? result.ErrorMessage.join(", ")
            : result.ErrorMessage
        );
      }

      const parsedResults = result.ParsedResults;
      if (
        !parsedResults ||
        !Array.isArray(parsedResults) ||
        parsedResults.length === 0
      ) {
        console.log("No text detected in image");
        return [];
      }

      const parsedText = parsedResults[0].ParsedText;
      if (!parsedText) {
        console.log("Empty text result");
        return [];
      }

      const lines = parsedText
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      console.log("Extracted lines:", lines);
      return lines;
    } catch (error) {
      console.error("OCR Error details:", error);

      if (error.message.includes("network") || error.message.includes("fetch")) {
        throw new Error("Network error: Please check your internet connection");
      } else if (
        error.message.includes("quota") ||
        error.message.includes("limit")
      ) {
        throw new Error("OCR API limit reached. Please try again later.");
      } else {
        throw new Error(`OCR failed: ${error.message}`);
      }
    }
  }
