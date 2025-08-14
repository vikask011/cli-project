import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Banner from "./components/Bannerpage";
import Whyus from "./components/Whyus";
import Services from "./components/Services";
import Testimonials from "./components/Comments";
import ClinicFacilities from "./components/Facilities";
import Footer from "./components/Footer";
import BottomBanner from "./components/Bottombanner";


function Home() {
  return (
    <Router>
      <Navbar />
      <Banner />
      <Whyus />
      <Services />
      <Testimonials />
      <ClinicFacilities />
      <BottomBanner />
      
      <Footer />

    </Router>
  );
}

export default Home;
