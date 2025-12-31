// src/components/Mp3generator/Mp3generator.tsx
import React, { useState } from "react";

const Mp3generator: React.FC = () => {
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [mp3Link, setMp3Link] = useState<string | null>(null);

  const handleGenerate = () => {
    // כאן תשלבי GEMINI או שירות הממיר ל-MP3
    setMp3Link("https://www.example.com/file.mp3");
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">המרת YouTube ל-MP3</h2>
      <input
        type="text"
        placeholder="הכנס קישור YouTube..."
        className="border p-2 rounded w-full mb-4"
        value={youtubeUrl}
        onChange={(e) => setYoutubeUrl(e.target.value)}
      />
      <button
        onClick={handleGenerate}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4 hover:bg-blue-600"
      >
        צור MP3
      </button>

      {mp3Link && (
        <div className="mt-4">
          <a
            href={mp3Link}
            download="song.mp3"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            הורד MP3
          </a>
        </div>
      )}
    </div>
  );
};

export default Mp3generator;
