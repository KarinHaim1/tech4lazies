import { GoogleGenAI } from "@google/genai";

export const handler = async (event) => {
  try {
    // בנטליפי, המידע מגיע ב-event.body כמחרוזת
    if (event.httpMethod !== "POST") {
      return { 
        statusCode: 405, 
        body: JSON.stringify({ error: "Method Not Allowed" }) 
      };
    }

    const body = JSON.parse(event.body);
    const prompt = body.prompt;

    if (!prompt) {
      return { 
        statusCode: 400, 
        body: JSON.stringify({ error: "Prompt is required" }) 
      };
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY  
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-preview-image",
      contents: prompt,
    });

    // חילוץ נתוני התמונה
    const parts = response.candidates[0].content.parts;
    const imagePart = parts.find(p => p.inlineData);

    if (!imagePart || !imagePart.inlineData) {
      throw new Error("AI did not return image data");
    }

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        // הוספת כותרות CORS למניעת חסימות בדפדפן
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
      },
      body: JSON.stringify({
        image: imagePart.inlineData.data
      })
    };
  } catch (error) {
    console.error("Cloud Function Error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};