import { GoogleGenAI } from "@google/genai";

export default async (req) => {
  try {
    const body = JSON.parse(req.body);
    const prompt = body.prompt;

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY  // ✅ כאן משתמשים במשתנה סביבה
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: prompt,
    });

    const parts = response.candidates[0].content.parts;
    const imagePart = parts.find(p => p.inlineData);

    return {
      statusCode: 200,
      body: JSON.stringify({
        image: imagePart.inlineData.data
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};
