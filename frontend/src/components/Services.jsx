import React from "react";
import { useNavigate } from "react-router-dom";

// Import images
import toothExtractionImg from "../assets/Teeth Extraction.png";
import dentureImg from "../assets/Artificial Complete Denture.png";
import toothFillingImg from "../assets/Tooth-Filling.jpg";
import teethCleaningImg from "../assets/Teeth Cleaning.png";
import bleachingImg from "../assets/Bleaching.png";
import orthoImg from "../assets/Orthodonic-Treatment.png";

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      title: "Tooth Extraction",
      description:
        "Safe and painless removal of impacted or decayed teeth.",
      image: toothExtractionImg,
    },
    {
      title: "Artificial Complete Denture",
      description:
        "Full mouth replacement to restore confidence and function.",
      image: dentureImg,
    },
    {
      title: "Tooth Filling",
      description:
        "Composite fillings for cavity treatment and tooth restoration.",
      image: toothFillingImg,
    },
    {
      title: "Teeth Cleaning or Scaling",
      description:
        "Preventive care to remove plaque and protect gums.",
      image: teethCleaningImg,
    },
    {
      title: "Bleaching",
      description:
        "Cosmetic whitening treatments for a brighter smile.",
      image: bleachingImg,
    },
    {
      title: "Orthodontic Treatment",
      description:
        "Braces and aligners to straighten and align teeth.",
      image: orthoImg,
    },
  ];

  return (
    <section className="bg-gray-50 py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Explore Our <span className="text-blue-600">Services</span>
        </h2>
        <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
          Providing comprehensive dental care with modern technology and a personal touch.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            onClick={() => navigate("/treatments")}
            className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-6 text-left">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4">{service.description}</p>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
