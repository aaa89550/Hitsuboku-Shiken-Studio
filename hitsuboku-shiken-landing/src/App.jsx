import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Individual from "./pages/Individual";
import Enterprise from "./pages/Enterprise";
import Creator from "./pages/Creator";
import "./styles/theme.css";

function App() {
  return (
    <Router basename="/Hitsuboku-Shiken-Studio">
      <div className="min-h-screen">
        <Header />
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route path="/individual" element={<Individual />} />
          <Route path="/enterprise" element={<Enterprise />} />
          <Route path="/creator" element={<Creator />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
