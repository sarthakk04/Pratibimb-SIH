// api/tesseractOcr.js
import Tesseract from 'tesseract.js';

export async function ocrWithTesseract(base64) {
  try {
    console.log('Starting Tesseract OCR...');
    
    const { data: { text } } = await Tesseract.recognize(
      `data:image/jpeg;base64,${base64}`,
      'eng', // English language
      { 
        logger: m => console.log(m) 
      }
    );
    
    const lines = text
      .split(/\r?\n/)
      .map(line => line.trim())
      .filter(line => line.length > 0);
    
    console.log('Tesseract extracted lines:', lines);
    return lines;
  } catch (error) {
    console.error('Tesseract OCR error:', error);
    throw new Error(`OCR failed: ${error.message}`);
  }
}

// For multilingual support (if you need other languages)
export async function ocrWithTesseractMultiLang(base64, language = 'eng') {
  try {
    console.log(`Starting Tesseract OCR with language: ${language}`);
    
    const { data: { text } } = await Tesseract.recognize(
      `data:image/jpeg;base64,${base64}`,
      language,
      { 
        logger: m => console.log(m) 
      }
    );
    
    const lines = text
      .split(/\r?\n/)
      .map(line => line.trim())
      .filter(line => line.length > 0);
    
    return lines;
  } catch (error) {
    console.error('Tesseract OCR error:', error);
    throw new Error(`OCR failed: ${error.message}`);
  }
}