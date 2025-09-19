import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Layout
import PageLayout from "./components/PageLayout";

// Main Pages
import Home from "./pages/Home";
import Services from "./pages/Services"; // New
import Portfolio from "./pages/Portfolio";
import InquiryPersonal from "./pages/InquiryPersonal"; // New
import InquiryBusiness from "./pages/InquiryBusiness"; // New
import Academy from "./pages/Academy"; // Renamed from VTuberAcademy
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router basename="/Hitsuboku-Shiken-Studio">
      <PageLayout>
        <Routes>
          {/* Main Routes */}
          <Route exact path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/inquiry/personal" element={<InquiryPersonal />} />
          <Route path="/inquiry/business" element={<InquiryBusiness />} />
          <Route path="/academy" element={<Academy />} />
          
          {/* Fallback Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageLayout>
    </Router>
  );
}

export default App;
