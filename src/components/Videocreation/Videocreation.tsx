import React, { useState } from "react";

const Videocreation: React.FC = () => {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const handleGenerate = () => {
    // כאן תשלבי את GEMINI ליצירת הווידאו
    setResult("https://www.w3schools.com/html/mov_bbb.mp4"); // דוגמה
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">יצירת סרטון</h2>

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
        צור סרטון
      </button>

      {/* הצגת התוצאה */}
      {result && (
        <div className="mt-4">
          <video
            src={result}
            controls
            className="max-w-full rounded shadow"
            title="תוצאה של יצירת סרטון"
          >
            הדפדפן שלך לא תומך בווידאו
          </video>
          <a
            href={result}
            download="video.mp4"
            className="block mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          >
            הורד סרטון
          </a>
        </div>
      )}
    </div>
  );
};

export default Videocreation;
