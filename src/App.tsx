import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import Profile from "./components/Profile/Profile";
import Imagecreation from "./components/Imagecreation/Imagecreation";
import Videocreation from "./components/Videocreation/Videocreation";
import Songcreation from "./components/Songcreation/Songcreation";
import Mp3generator from "./components/Mp3generator/Mp3generator";

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <div className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/imagecreation" element={<Imagecreation />} />
          <Route path="/videocreation" element={<Videocreation />} />
          <Route path="/songcreation" element={<Songcreation />} />
          <Route path="/mp3generator" element={<Mp3generator />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
