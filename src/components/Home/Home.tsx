// src/components/Home/Home.tsx
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">ברוכים הבאים ל-Tech4Lazies</h1>
      <p className="text-lg mb-2">
        באתר זה תוכלו ליצור תמונות, סרטונים ושירים בקלות על בסיס פרומפטים.
      </p>
      <p className="text-lg">
        בנוסף תוכלו להמיר קישורי YouTube ל-MP3 ולנהל את ההורדות שלכם.
      </p>
    </div>
  );
};

export default Home;
