import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <>
      {/* Full-width line above footer */}
      <div className="w-full h-0.5 bg-black"></div>

      <footer className="bg-white text-black py-10">
        <div className="max-w-6xl mx-auto px-4 grid gap-8 md:grid-cols-4">
          {/* Address & Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <p className="text-sm mb-2 leading-relaxed">
              B2/8, SBM Layout, Anthivadi, Hosur,
              <br /> Tamil Nadu 635109, India
            </p>
            <p className="text-sm mb-2">
              Email:{" "}
              <a
                href="mailto:info@sakthidentalclinic.in"
                className="hover:underline text-blue-700"
              >
                info@sakthidentalclinic.in
              </a>
            </p>
            <p className="text-sm">
              Phone:{" "}
              <a href="tel:+919862890897" className="hover:underline text-blue-700">
                +91 9862890897
              </a>{" "}
              /{" "}
              <a href="tel:+919363298118" className="hover:underline text-blue-700">
                +91 9363298118
              </a>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link to="/treatments" className="hover:underline">
                  Treatments
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:underline">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Treatments */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Key Treatments</h3>
            <ul className="space-y-2 text-sm">
              <li>Teeth Cleaning & Scaling</li>
              <li>Root Canal Therapy</li>
              <li>Dental Implants</li>
              <li>Orthodontic Braces</li>
              <li>Teeth Whitening</li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4 text-xl">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-500 transition-colors duration-300"
              >
                <FaInstagram />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition-colors duration-300"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red-500 transition-colors duration-300"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom text */}
        <div className="text-center text-xs text-gray-500 mt-8">
          © {new Date().getFullYear()} Sakthi Dental Clinic. All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default Footer;
