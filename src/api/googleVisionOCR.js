const GOOGLE_VISION_API_KEY = "Your Google API Key"; // Replace with your actual key
const GOOGLE_VISION_API_URL = `https://vision.googleapis.com/v1/images:annotate?key=${GOOGLE_VISION_API_KEY}`;

/**
 * Google Vision API OCR function
 * @param {string} base64 - Base64 encoded image
 * @param {string} language - Language hint (en, hi, etc.)
 * @returns {Promise<string[]>} Array of text lines
 */
export async function googleVisionOCR(base64, language = "en") {
  try {
    console.log("Starting Google Vision OCR process...");

    // Remove data URI prefix if present
    let cleanBase64 = base64;
    if (base64.includes("base64,")) {
      cleanBase64 = base64.split("base64,")[1];
    }

    // Check if API key is set
    if (
      !GOOGLE_VISION_API_KEY ||
      GOOGLE_VISION_API_KEY === "YOUR_GOOGLE_VISION_API_KEY_HERE"
    ) {
      throw new Error(
        "Google Vision API key not configured. Please add your API key."
      );
    }

    const requestData = {
      requests: [
        {
          image: {
            content: cleanBase64,
          },
          features: [
            {
              type: "TEXT_DETECTION",
              maxResults: 1,
            },
          ],
          imageContext: {
            languageHints: [language],
          },
        },
      ],
    };

    console.log("Sending request to Google Vision API...");

    const response = await fetch(GOOGLE_VISION_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestData),
    });

    console.log("Response status:", response.status);

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Google Vision API error:", errorData);
      throw new Error(
        `Google Vision API error: ${response.status} - ${
          errorData.error?.message || "Unknown error"
        }`
      );
    }

    const result = await response.json();
    console.log("Google Vision Response:", JSON.stringify(result, null, 2));

    // Extract text from Google Vision response
    if (
      result.responses &&
      result.responses[0] &&
      result.responses[0].fullTextAnnotation
    ) {
      const fullText = result.responses[0].fullTextAnnotation.text;

      // Split into lines and clean up
      const lines = fullText
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      console.log("Extracted lines:", lines);
      return lines;
    } else {
      console.log("No text detected in image");
      return [];
    }
  } catch (error) {
    console.error("Google Vision OCR Error details:", error);

    if (error.message.includes("network") || error.message.includes("fetch")) {
      throw new Error("Network error: Please check your internet connection");
    } else if (error.message.includes("API key")) {
      throw new Error(
        "Google Vision API key not configured. Please add your API key."
      );
    } else if (
      error.message.includes("quota") ||
      error.message.includes("limit")
    ) {
      throw new Error(
        "Google Vision API quota exceeded. Please try again later."
      );
    } else {
      throw new Error(`Google Vision OCR failed: ${error.message}`);
    }
  }
}

/**
 * Alternative function that returns the full text instead of lines
 */
export async function googleVisionOCRFullText(base64, language = "en") {
  try {
    const lines = await googleVisionOCR(base64, language);
    return lines.join("\n");
  } catch (error) {
    throw error;
  }
}
