import React from "react";
import { useParams, Link } from "react-router-dom";

// Image Imports
import TeethCleaningImg from "../assets/Teeth Cleaning.png";
import ToothFillingImg from "../assets/Tooth-Filling.jpg";
import ToothExtractionImg from "../assets/Teeth Extraction.png";
import DentureImg from "../assets/Artificial Complete Denture.png";
import ImplantsImg from "../assets/Impants.png";
import LaserImg from "../assets/Laser-Surgery.png";
import RootCanalImg from "../assets/Root Canal Treatment.png";
import WisdomToothImg from "../assets/Wisdom Teeth Removal.png";
import BridgeImg from "../assets/Fixed Partial Denture.png";
import WhiteningImg from "../assets/Bleaching.png";
import VeneersImg from "../assets/Veneer Treatment.jpg";
import PediatricImg from "../assets/Pediatric-dentistry.png";
import FlapSurgeryImg from "../assets/Flap-surgery.png";
import BracesImg from "../assets/Orthodonic-Treatment.png";
import ClearAlignersImg from "../assets/Aligner.png";

const treatmentsData = [
  {
    id: 0,
    title: "Teeth Cleaning & Scaling",
    img: TeethCleaningImg,
    desc: "We provide thorough teeth cleaning and scaling to remove plaque, tartar, and stains that regular brushing can’t eliminate. This procedure helps prevent gum disease, improves oral hygiene, and leaves your mouth feeling fresh and healthy."
  },
  {
    id: 1,
    title: "Tooth Filling",
    img: ToothFillingImg,
    desc: "At Sakthi Dental Clinic, we specialize in restoring smiles through expert tooth filling services. Whether tooth damage is caused by cavities, trauma, or wear from habits like teeth grinding or nail-biting, our team uses high-quality materials and the latest techniques to repair and protect your teeth. We focus on sealing gaps effectively to prevent future decay and ensure long-term oral health. Our goal is to preserve your natural tooth structure while enhancing both function and appearance, giving you a healthier, more confident smile."
  },
  {
    id: 2,
    title: "Tooth Extraction",
    img: ToothExtractionImg,
    desc: "When a tooth is beyond repair, Sakthi Dental Clinic ensures that the extraction process is handled with the utmost care and comfort. Our experienced dental team evaluates every option before recommending removal, but when necessary, we perform extractions using gentle techniques to minimize discomfort. We prioritize creating a stress-free environment, explaining each step to our patients. Your health and comfort are always our focus, and we aim to make tooth extraction as smooth and painless as possible, supporting you through every stage of recovery."
  },
  {
    id: 3,
    title: "Artificial Complete Denture",
    img: DentureImg,
    desc: "At Sakthi Dental Clinic, we craft high-quality complete dentures to restore both function and aesthetics for patients with missing teeth. Our dentures are designed with precision using durable materials, providing a natural look and a comfortable fit. Whether you're replacing several teeth or a full arch, our customized solutions help you regain confidence and improve daily functionality. We focus on delivering practical, long-lasting dentures that enhance your smile and overall oral health."
  },
  {
    id: 4,
    title: "Dental Implants",
    img: ImplantsImg,
    desc: "Dental implants at Sakthi Dental Clinic offer a modern and reliable solution for replacing missing teeth. Using biocompatible materials like titanium, we securely place artificial roots into the jawbone, creating a stable foundation for prosthetic teeth. Our advanced implant procedures restore both the appearance and strength of your smile, ensuring a natural feel and long-lasting results. Trust our experienced team to help you regain optimal oral function and confidence with cutting-edge implant technology."
  },
  {
    id: 5,
    title: "Laser Dentistry",
    img: LaserImg,
    desc: "At Sakthi Dental Clinic, we utilize advanced laser technology to perform precise, minimally invasive dental treatments. From soft tissue surgeries to gum care, laser procedures offer faster healing, reduced discomfort, and enhanced accuracy. Whether you're undergoing gum reshaping or other corrective treatments, our state-of-the-art laser equipment ensures efficient, safe, and comfortable care tailored to your needs."
  },
  {
    id: 6,
    title: "Root Canal Therapy",
    img: RootCanalImg,
    desc: "When tooth infections reach deep into the pulp, root canal treatment becomes essential. At Sakthi Dental Clinic, we carefully remove infected tissue, clean the area thoroughly, and seal the tooth to prevent future issues. Our focus is on relieving pain, eliminating infection, and preserving your natural tooth structure for long-term dental health."
  },
  {
    id: 7,
    title: "Wisdom Tooth Extraction",
    img: WisdomToothImg,
    desc: "If impacted or problematic, wisdom teeth can cause discomfort and oral health risks. At Sakthi Dental Clinic, we specialize in gentle and effective wisdom tooth removal, using modern techniques and anesthesia options to ensure a smooth, pain-free experience. We also provide comprehensive post-operative care to support quick recovery and lasting comfort."
  },
  {
    id: 8,
    title: "Fixed Partial Denture (Bridge)",
    img: BridgeImg,
    desc: "Our expertly crafted fixed partial dentures offer a secure solution for replacing missing teeth by anchoring prosthetic teeth to adjacent natural teeth or implants. At Sakthi Dental Clinic, we focus on custom-made dental bridges that restore your smile’s appearance while improving chewing function and maintaining oral stability."
  },
  {
    id: 9,
    title: "Teeth Whitening (Bleaching)",
    img: WhiteningImg,
    desc: "Brighten your smile with professional teeth whitening services at Sakthi Dental Clinic. We treat both external and internal stains, using safe bleaching agents to lighten your teeth by several shades. Whether addressing discoloration from food, beverages, or age, our whitening treatments restore your smile's natural radiance and boost your confidence."
  },
  {
    id: 10,
    title: "Veneers",
    img: VeneersImg,
    desc: "Transform your smile with dental veneers—thin, custom-made shells designed to cover imperfections such as chips, gaps, or discoloration. At Sakthi Dental Clinic, we offer high-quality veneers that enhance your teeth’s appearance, giving you a flawless and natural-looking smile."
  },
  {
    id: 11,
    title: "Pediatric Dentistry",
    img: PediatricImg,
    desc: "At Sakthi Dental Clinic, we provide gentle and comprehensive dental care for children. Our friendly team creates a welcoming environment, ensuring young patients feel safe and comfortable during their visits. From routine check-ups to preventive treatments, we focus on building healthy dental habits for a lifetime of bright smiles."
  },
  {
    id: 12,
    title: "Flap Surgery",
    img: FlapSurgeryImg,
    desc: "For advanced gum disease, flap surgery may be necessary. Our skilled team at Sakthi Dental Clinic performs this procedure by lifting the gum tissue to remove deep-seated plaque and bacteria, then repositioning it for optimal healing. This treatment helps prevent further periodontal issues and supports gum health."
  },
  {
    id: 13,
    title: "Orthodontic Braces",
    img: BracesImg,
    desc: "Correct misaligned teeth with customized orthodontic treatments at Sakthi Dental Clinic. We offer a variety of braces—metal, ceramic, or lingual—to suit your preferences. Our goal is to achieve improved alignment, better bite function, and a confident, harmonious smile."
  },
  {
    id: 14,
    title: "Clear Aligners",
    img: ClearAlignersImg,
    desc: "For a discreet alternative to traditional braces, Sakthi Dental Clinic offers clear aligners. These transparent, removable trays gradually shift your teeth into perfect alignment, providing comfort and flexibility throughout your orthodontic journey."
  }
];

export default function TreatmentDetail() {
  const { id } = useParams();
  const treatment = treatmentsData.find((t) => t.id === Number(id));

  if (!treatment) {
    return (
      <div className="min-h-screen bg-blue-600 flex items-center justify-center px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-white">Treatment not found</h2>
        <Link to="/treatments" className="text-white underline mt-4 block">
          Back to Treatments
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-l from-white via-blue-50 to-blue-100 px-4 py-12 pt-28 ">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
        {/* Image */}
        <img
          src={treatment.img}
          alt={treatment.title}
          className="w-full max-h-[450px] object-cover rounded-lg shadow-lg"
        />

        {/* Text Section */}
        <div className="flex flex-col justify-between text-black">
          <div>
            <h1 className="text-3xl font-bold mb-4">{treatment.title}</h1>

            {/* Break description into readable paragraphs */}
            {treatment.desc.split(". ").map((sentence, index) => (
              <p key={index} className="mb-4">
                {sentence.trim()}.
              </p>
            ))}
          </div>

          {/* Back Button */}
          <Link
            to="/treatments"
            className="self-start mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          >
            Back to Treatments
          </Link>
        </div>
      </div>
    </div>
  );
}
