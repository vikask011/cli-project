import React from "react";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

const Whyus = () => {
  const features = [
    {
      title: "All-in-One Care",
      description:
        "From general dentistry to specialized treatments, everything under one roof.",
    },
    {
      title: "Experienced Doctors",
      description:
        "Our dentists are professionally trained and committed to personalized patient care.",
    },
    {
      title: "Patient-Centric Approach",
      description:
        "We prioritize comfort, safety, and transparency in every treatment we offer.",
    },
    {
      title: "Technology-Driven Services",
      description:
        "Modern tools and equipment ensure precision and safety.",
    },
  ];

  return (
    <section className="bg-gradient-to-r from-white via-blue-50 to-blue-100 py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Why Choose <span className="text-blue-600">Sakthi Dental Clinic?</span>
        </h2>
        <p className="text-gray-600 mb-12 max-w-3xl mx-auto">
          At Sakthi Dental Clinic, we believe in delivering more than just treatments— 
          we deliver care, comfort, and confidence with every smile.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-blue-50 hover:bg-blue-100 transition-all p-6 rounded-xl shadow-md text-left"
            >
              <div className="flex items-start space-x-4">
                <CheckCircleIcon className="h-8 w-8 text-blue-600 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mt-2">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Whyus;
