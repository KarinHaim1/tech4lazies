// src/components/Navbar/Navbar.tsx
import React from "react";
import { NavLink } from "react-router-dom";

const Navbar: React.FC = () => {
  const tabs = [
    { name: "בית", path: "/" },
    { name: "פרופיל", path: "/profile" },
    { name: "יצירת תמונה", path: "/imagecreation" },
    { name: "יצירת סרטון", path: "/videocreation" },
    { name: "יצירת שיר", path: "/songcreation" },
    { name: "MP3", path: "/mp3generator" },
  ];

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center flex-wrap">
      {/* טאבים */}
      <ul className="flex flex-wrap gap-4">
        {tabs.map((tab) => (
          <li key={tab.path}>
            <NavLink
              to={tab.path}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md ${
                  isActive ? "bg-blue-500" : "hover:bg-gray-700"
                }`
              }
            >
              {tab.name}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* לוגו */}
      <div className="ml-4">
        <img src="/logo.png" alt="לוגו האתר" className="h-10 w-auto" />
      </div>
    </nav>
  );
};

export default Navbar;
