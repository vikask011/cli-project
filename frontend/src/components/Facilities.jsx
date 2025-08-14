import React from "react";
import CityCenterIcon from "../assets/Icon-city-center.png";
import ParkingIcon from "../assets/Icon-parking.png";
import DoctorsIcon from "../assets/Icon-doctors.png";
import PickupIcon from "../assets/Icon-pickup.png";
import WheelChairIcon from "../assets/Icon-wheel-chair.png";

const ClinicFacilities = () => {
  const facilities = [
    {
      icon: CityCenterIcon,
      title: "Convenient central location",
    },
    {
      icon: ParkingIcon,
      title: "Hassle-free parking",
    },
    {
      icon: DoctorsIcon,
      title: "Doctors available daily (9 AM – 9 PM)",
    },
    {
      icon: PickupIcon,
      title: "Pickup & drop-off support",
    },
    {
      icon: WheelChairIcon,
      title: "Wheelchair access",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto mt-16 px-4">
      {/* Accent line */}
      <div className="flex justify-center mb-3">
        <span className="block w-52 h-1 bg-black rounded-full"></span>
      </div>

      {/* Title with different colors */}
      <h2 className="text-4xl font-bold text-center mb-12">
        <span className="text-black">Clinic</span>{" "}
        <span className="text-blue-600">Facilities</span>
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {facilities.map((facility, index) => (
          <div
            key={index}
            className="bg-white shadow-xl rounded-2xl p-8 flex flex-col items-center text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-gray-100"
          >
            <div className="bg-blue-50 rounded-full p-5 shadow-md mb-5">
              <img
                src={facility.icon}
                alt={facility.title}
                className="w-20 h-20 object-contain"
              />
            </div>
            <p className="text-lg font-semibold text-gray-700 leading-snug">
              {facility.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ClinicFacilities;
