// src/components/Imagecreation/Imagecreation.tsx
import React, { useState } from "react";

const Imagecreation: React.FC = () => {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/.netlify/functions/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ prompt })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "שגיאה ביצירת תמונה");
      }

      const imgUrl = `data:image/png;base64,${data.image}`;
      setResult(imgUrl);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">יצירת תמונה</h2>

      <input
        type="text"
        placeholder="הכנס פרומפט כאן..."
        className="border p-2 rounded w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="bg-blue-500 disabled:bg-gray-400 text-white px-4 py-2 rounded mb-4 hover:bg-blue-600 transition"
      >
        {loading ? "יוצר תמונה..." : "צור תמונה"}
      </button>

      {error && (
        <p className="text-red-500 mb-4">
          ❌ {error}
        </p>
      )}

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
