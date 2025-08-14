import React from "react";
import { Link } from "react-router-dom";
import bannerImg from "../assets/Banner-Img-1.jpg";

const Banner = () => {
  return (
    <section className="w-full mt-[80px]"> {/* Push below navbar */}
      {/* Hero Section */}
      <div className="relative w-full min-h-[70vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden">
        
        {/* Background image with zoom animation */}
        <img
          src={bannerImg}
          alt="A professional dentist checking a child's teeth, symbolizing gentle and specialized dental care."
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 animate-slowZoom"
        />

        {/* Subtle dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl text-center text-white px-4 sm:px-6 md:px-8 animate-fadeIn">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow-xl tracking-wide">
            Specialized Dental Care for Women, Children & Families
          </h1>
          <p className="text-base sm:text-lg md:text-xl mb-8 max-w-2xl mx-auto font-light drop-shadow-lg">
            Experience compassionate, expert-led dental services tailored to your unique needs —
            all in a modern and welcoming environment.
          </p>

          {/* CTA Button */}
          <Link
            to="/book"
            aria-label="Fix an Appointment"
            className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-full font-bold 
                       transition duration-300 transform hover:scale-105 shadow-lg 
                       hover:shadow-blue-400/50"
          >
            Book an Appointment
          </Link>
<br />
          {/* Welcome card */}
          <div className="mt-8 inline-block bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-lg shadow-xl border border-white/30">
            <p className="text-base sm:text-lg font-semibold leading-snug">
              You are always in safe hands. <br className="sm:hidden" /> We are ready to help, anytime.
            </p>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes slowZoom {
            0% { transform: scale(1.05); }
            100% { transform: scale(1.1); }
          }
          .animate-slowZoom {
            animation: slowZoom 15s ease-in-out infinite alternate;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 1.2s ease-out forwards;
          }
        `}
      </style>
    </section>
  );
};

export default Banner;
