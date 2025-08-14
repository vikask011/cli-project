import React from "react";
import bannerImg2 from "../assets/Banner-Img-2.jpg";
import bannerImg3 from "../assets/Banner-Img-3.jpg";

const BottomBanner = () => {
  return (
    <section className="relative bg-gradient-to-r from-white via-blue-50 to-blue-100 mt-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center px-6 py-16 gap-12">
        {/* Left Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-4xl font-extrabold text-blue-900 mb-4 leading-tight">
            Your Smile, Our Priority
          </h2>
          <p className="text-gray-700 text-lg font-light mb-8 max-w-lg mx-auto md:mx-0">
            At Sakthi Dental Clinic, we combine advanced technology with compassionate care to give you the healthiest, happiest smile. Book your appointment today and experience the difference.
          </p>
          <a
            href="/book"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full shadow-lg hover:bg-blue-700 transition duration-300 transform hover:scale-105 font-semibold"
          >
            Book an Appointment
          </a>
        </div>

        {/* Right Images with new staggered layout */}
{/* Right Images with responsive layout */}
<div className="md:w-1/2 relative h-96 flex items-center justify-center gap-4">
  {/* Mobile: show only one image */}
  <img
    src={bannerImg2}
    alt="A professional dentist helping a patient, symbolizing expert care."
    className="w-5/6 rounded-2xl shadow-xl object-cover h-48 md:hidden transition duration-300 hover:scale-105"
  />

  {/* Desktop: show staggered images */}
  <img
    src={bannerImg2}
    alt="A professional dentist helping a patient, symbolizing expert care."
    className="hidden md:block md:absolute md:top-0 md:left-1/2 md:transform md:-translate-x-full md:w-[calc(50%-1rem)] rounded-2xl shadow-xl object-cover h-2/3 transition duration-300 hover:scale-105"
  />
  <img
    src={bannerImg3}
    alt="A clean, modern dental clinic room, symbolizing a welcoming environment."
    className="hidden md:block md:absolute md:bottom-0 md:right-1/2 md:transform md:translate-x-full md:w-[calc(50%-1rem)] rounded-2xl shadow-xl object-cover h-2/3 transition duration-300 hover:scale-105"
  />
</div>


      </div>
    </section>
  );
};

export default BottomBanner;