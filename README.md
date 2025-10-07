# Lens Clone Prototype (Expo + NativeWind)

Quick prototype of a Google Lens–like app in React Native (Expo) that:
- Uploads or scans images (Expo Image Picker)
- Runs OCR via OCR.Space (client-side)
- Lets user select detected text lines
- Calls Groq LLaMA 3.1 8B Instant directly from the client (prototype) to *transliterate*
- Saves transliterations to AsyncStorage (History)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Add your Groq API key:
- Copy `.env.example` to `.env` and put your `GROQ_API_KEY`.
- Or edit `src/config.js` and set `GROQ_API_KEY` and `GROQ_ENDPOINT` directly.

> NOTE: In this prototype the mobile app calls Groq directly. This exposes the key in the bundle — acceptable for prototyping only. For production, use a server-side proxy.

3. Start Expo:
```bash
npx expo start
```

4. Open in Expo Go on your device and test.

## Files
- App.js — entry + navigation
- src/screens — Main, History, Profile
- src/api — ocr and groq wrapper
- tailwind.config.js & nativewind setup included

