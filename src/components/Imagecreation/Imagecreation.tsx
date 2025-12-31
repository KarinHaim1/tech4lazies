// src/components/Imagecreation/Imagecreation.tsx
import React, { useState } from "react";

const Imagecreation: React.FC = () => {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const handleGenerate = () => {
    // כאן תשלבי את GEMINI ליצירת התמונה
    setResult("https://via.placeholder.com/400x200.png?text=תמונה+נוצרה"); // דוגמה
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">יצירת תמונה</h2>

      {/* פרומפט */}
      <input
        type="text"
        placeholder="הכנס פרומפט כאן..."
        className="border p-2 rounded w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      {/* כפתור Generate */}
      <button
        onClick={handleGenerate}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4 hover:bg-blue-600 transition"
      >
        צור תמונה
      </button>

      {/* הצגת התוצאה */}
      {result && (
        <div className="mt-4">
          <img
            src={result}
            alt="תוצאה של יצירת תמונה"
            className="max-w-full rounded shadow"
          />
          <a
            href={result}
            download="image.png"
            className="block mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          >
            הורד תמונה
          </a>
        </div>
      )}
    </div>
  );
};

export default Imagecreation;
