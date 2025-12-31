// src/components/Profile/Profile.tsx
import React, { useState } from "react";

const Profile: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [creditCard, setCreditCard] = useState("");
  const [history, setHistory] = useState<string[]>(["דוגמה 1", "דוגמה 2"]);

  const handleSave = () => {
    alert("שמירה בוצעה!");
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="p-4 max-w-2xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold mb-4">פרופיל אישי</h2>

      {/* פרטים אישיים */}
      <div className="space-y-2">
        <input
          type="text"
          placeholder="שם מלא"
          className="border p-2 rounded w-full"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="מייל"
          className="border p-2 rounded w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="tel"
          placeholder="טלפון"
          className="border p-2 rounded w-full"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <input
          type="password"
          placeholder="עדכון סיסמה"
          className="border p-2 rounded w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <hr />

      {/* פרטי אשראי */}
      <div className="space-y-2">
        <input
          type="text"
          placeholder="פרטי אשראי"
          className="border p-2 rounded w-full"
          value={creditCard}
          onChange={(e) => setCreditCard(e.target.value)}
        />
      </div>

      <hr />

      {/* היסטוריית הורדות */}
      <div>
        <h3 className="text-xl font-bold mb-2">היסטוריית הורדות</h3>
        {history.length === 0 ? (
          <p>אין היסטוריה</p>
        ) : (
          <ul className="space-y-1">
            {history.map((item, idx) => (
              <li key={idx} className="flex justify-between items-center border p-2 rounded">
                {item}
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  onClick={() => setHistory(history.filter((_, i) => i !== idx))}
                >
                  מחק
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="flex gap-4 mt-2">
          <button
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            onClick={handleClearHistory}
          >
            ניקוי היסטוריה
          </button>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            onClick={handleSave}
          >
            שמירה
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
