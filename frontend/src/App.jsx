import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Banner from "./components/Bannerpage";
import Whyus from "./components/Whyus";
import Services from "./components/Services";
import Testimonials from "./components/Comments";
import ClinicFacilities from "./components/Facilities";
import Footer from "./components/Footer";
import BottomBanner from "./components/Bottombanner";
import AboutUs from "./pages/About";
import Treatments from "./pages/Treatments";
import Faqs from "./pages/Faqs";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import BookAppointment from "./pages/Book";
import TreatmentDetail from "./pages/TreatmentDetail";

function AppContent() {
  const location = useLocation();

  // Pages where footer should be hidden
  const hideFooterPaths = ["/about", "/treatments", "/contact","/faqs","/book","/privacy-policy"];
  const hideFooter =
    hideFooterPaths.includes(location.pathname) ||
    location.pathname.startsWith("/treatment/");

  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Banner />
              <Whyus />
              <Services />
              <Testimonials />
              <ClinicFacilities />
              <BottomBanner />
            </>
          }
        />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/treatments" element={<Treatments />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/book" element={<BookAppointment />} />
        <Route path="/treatment/:id" element={<TreatmentDetail />} />
      </Routes>
      {!hideFooter && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
