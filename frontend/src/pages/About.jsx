import React from "react";
import drAnupriya from "../assets/Dr-Anupriya.jpg";

const AboutUs = () => {
  return (
    <section className="bg-white text-gray-800 pt-24 pb-16 px-6 md:px-12">
      {/* Top Section - Dr. Anupriya Intro */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div className="flex justify-center">
          <img
            src={drAnupriya}
            alt="Dr. Anupriya"
            className="rounded-2xl shadow-lg w-full max-w-sm object-cover"
          />
        </div>

        {/* Text */}
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-2">
            Get to Know <span className="text-blue-600">Dr. Anupriya</span>
          </h1>
          <h2 className="text-lg font-semibold text-gray-600 mb-6">
            Your Trusted Partner in Dental Care
          </h2>
          <p className="leading-relaxed mb-4">
            Bringing over 20 years of expertise, Dr. Anupriya stands as a leading
            figure in modern dentistry at Hosur. A proud alumna of the renowned
            Government Dental College, she began her professional journey after
            graduating in 2000.
          </p>
          <p className="leading-relaxed mb-4">
            Her passion for delivering exceptional dental care was further
            nurtured during six impactful years at Mathura Clinic, where she
            refined her clinical skills and deepened her commitment to patient
            wellbeing. In 2004, Dr. Anupriya established Sakthi Dental Clinic in
            Hosur with a clear vision — to make high-quality dental care
            accessible to all.
          </p>
          <p className="leading-relaxed">
            Her dedication extends beyond private practice, reflected in her
            long-standing service with the Primary Health Center at Chandara
            Hospital, where she has been a trusted dental consultant for over a
            decade.
          </p>
        </div>
      </div>

      {/* Clinic Philosophy */}
      <div className="max-w-5xl mx-auto mt-16 text-center">
        <p className="text-lg text-gray-700 leading-relaxed">
          At Sakthi Dental Clinic, we believe that a healthy smile is a gateway
          to confidence and wellbeing. Our clinic blends advanced dental
          technology with a warm, patient-friendly environment to ensure every
          visit is comfortable and stress-free. From routine check-ups to
          specialized treatments, we prioritize personalized care tailored to
          your unique dental needs.
        </p>
        <p className="mt-4 text-lg text-gray-700">
          Whether you're looking for preventive care, cosmetic enhancements, or
          restorative solutions, Dr. Anupriya and her team are committed to
          delivering excellence at every step. Because here, your smile isn’t
          just treated — it’s celebrated.
        </p>
      </div>

      {/* Vision & Mission */}
      <div className="max-w-7xl mx-auto mt-16 grid md:grid-cols-2 gap-12">
        <div className="bg-blue-50 p-8 rounded-xl shadow-md">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">Our Vision</h3>
          <p className="text-gray-700 leading-relaxed">
            To be a leading force in modern dentistry, known for setting new
            standards in patient care, innovation, and community engagement.
            Building trust, encouraging preventive practices, and fostering a
            culture of excellence are key to making a lasting impact.
          </p>
        </div>
        <div className="bg-blue-50 p-8 rounded-xl shadow-md">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">Our Mission</h3>
          <p className="text-gray-700 leading-relaxed">
            To redefine oral healthcare by delivering personalized,
            compassionate, and advanced dental services in a welcoming
            environment. We integrate state-of-the-art technology with
            patient-centric care to promote long-lasting oral health.
          </p>
        </div>
      </div>

      {/* Team Members */}
      <div className="max-w-5xl mx-auto mt-16">
        <h3 className="text-2xl font-bold text-blue-900 mb-6 text-center">
          Meet Our Team
        </h3>
        <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 text-center">
          {[
            "Dr. Anupriya (Founder)",
            "Dr. Ananya Iyer (Prosthodontist)",
            "Dr. Meera Subramanian (Endodontist)",
            "Dr. Arvind Kumar (Dental Surgeon)",
            "Dr. Sneha N (Orthodontist)",
            "Dr. Srinivas Rohit Ramanujam (Implantologist)",
            "Dr. Balu (Laser Surgeon)",
            "Dr. Vikram Raj Kishore (Aligners Partner)",
            "Dr. Ajay Jumar (Oral & Maxillofacial Surgeon)",
          ].map((name, index) => (
            <li
              key={index}
              className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 hover:shadow-md transition"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AboutUs;
