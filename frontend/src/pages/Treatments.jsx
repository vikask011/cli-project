// src/pages/Treatments.jsx
import React from "react";
import { Link } from "react-router-dom";

// ✅ Correct & consistent image imports
import TeethCleaningImg from "../assets/Teeth Cleaning.png";
import ToothFillingImg from "../assets/Tooth-Filling.jpg";
import ToothExtractionImg from "../assets/Teeth Extraction.png";
import DentureImg from "../assets/Artificial Complete Denture.png";
import ImplantsImg from "../assets/Impants.png";
import LaserImg from "../assets/Laser-Surgery.png";
import RootCanalImg from "../assets/Root Canal Treatment.png";
import WisdomToothImg from "../assets/Wisdom Teeth Removal.png";
import FixedPartialImg from "../assets/Fixed Partial Denture.png";
import WhiteningImg from "../assets/Bleaching.png";
import VeneerImg from "../assets/Veneer Treatment.jpg";
import PediatricImg from "../assets/Pediatric-dentistry.png";
import FlapSurgeryImg from "../assets/Flap-surgery.png";
import OrthoImg from "../assets/Orthodonic-Treatment.png";
import AlignerImg from "../assets/Aligner.png";

export const treatmentsData = [
  { id: 0, title: "Teeth Cleaning & Scaling", img: TeethCleaningImg, desc: "Advanced plaque and tartar removal for healthier gums." },
  { id: 1, title: "Tooth Filling", img: ToothFillingImg, desc: "Restore damaged teeth with durable fillings." },
  { id: 2, title: "Tooth Extraction", img: ToothExtractionImg, desc: "Gentle, comfortable tooth removal." },
  { id: 3, title: "Artificial Complete Denture", img: DentureImg, desc: "Natural-looking, comfortable dentures." },
  { id: 4, title: "Dental Implants", img: ImplantsImg, desc: "Permanent tooth replacement solutions." },
  { id: 5, title: "Laser Dentistry", img: LaserImg, desc: "Minimally invasive, precise dental care." },
  { id: 6, title: "Root Canal Therapy", img: RootCanalImg, desc: "Preserve natural teeth and remove infection." },
  { id: 7, title: "Wisdom Tooth Extraction", img: WisdomToothImg, desc: "Safe removal of problematic wisdom teeth." },
  { id: 8, title: "Fixed Partial Denture (Bridge)", img: FixedPartialImg, desc: "Strong, stable tooth replacements." },
  { id: 9, title: "Teeth Whitening (Bleaching)", img: WhiteningImg, desc: "Brighten your smile safely." },
  { id: 10, title: "Veneers", img: VeneerImg, desc: "Transform your smile with porcelain veneers." },
  { id: 11, title: "Pediatric Dentistry", img: PediatricImg, desc: "Gentle dental care for kids." },
  { id: 12, title: "Flap Surgery", img: FlapSurgeryImg, desc: "Advanced gum disease treatment." },
  { id: 13, title: "Orthodontic Braces", img: OrthoImg, desc: "Align teeth with metal, ceramic, or lingual braces." },
  { id: 14, title: "Clear Aligners", img: AlignerImg, desc: "Discreet teeth straightening trays." }
];

export default function Treatments() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-16 pt-28">
        <h1 className="text-4xl font-bold text-center mb-12 text-blue-900">
          Our Treatments
        </h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatmentsData.map((item) => (
            <Link
              to={`/treatment/${item.id}`}
              key={item.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-transform duration-300 hover:scale-[1.03] overflow-hidden group"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              {/* Text */}
              <div className="p-5 text-center">
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
