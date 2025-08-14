import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white fixed w-full z-20 top-0 left-0 border-b border-gray-200">
      <div className="flex items-center justify-between px-4 py-4 w-full max-w-7xl mx-auto">
        
        {/* Logo flush to far left */}
        <div className="flex-shrink-0 -ml-4"> {/* negative margin to push fully left */}
          <Link to="/" className="flex items-center space-x-3">
            <img src={logo} className="h-15 w-50" alt="Site Logo" />
          </Link>
        </div>

        {/* Center Menu Links (on desktop) */}
        <div className="items-center justify-center hidden md:flex md:order-1" id="navbar-sticky">
          <ul className="flex space-x-8 font-medium text-black">
            <li>
              <Link to="/" className="hover:text-blue-700">Home</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-blue-700">About Us</Link>
            </li>
            <li>
              <Link to="/treatments" className="hover:text-blue-700">Treatments</Link>
            </li>
            <li>
              <Link to="/faqs" className="hover:text-blue-700">FAQs</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-blue-700">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="flex md:order-2 items-center space-x-3">
          <Link
            to="/book"
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 
                       font-medium rounded-lg text-sm px-4 py-2 text-center"
          >
            Book Appointment
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden 
                       hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
            aria-controls="mobile-menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            {!mobileMenuOpen ? (
              <svg
                className="w-5 h-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 17 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 1h15M1 7h15M1 13h15"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {mobileMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <ul className="flex flex-col px-4 pt-2 pb-4 space-y-1 font-medium text-black bg-white border-t border-gray-200">
            <li>
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 px-3 hover:bg-gray-100 rounded"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 px-3 hover:bg-gray-100 rounded"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/treatments"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 px-3 hover:bg-gray-100 rounded"
              >
                Treatments
              </Link>
            </li>
            <li>
              <Link
                to="/faqs"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 px-3 hover:bg-gray-100 rounded"
              >
                FAQs
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 px-3 hover:bg-gray-100 rounded"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
