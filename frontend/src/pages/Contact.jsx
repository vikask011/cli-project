// src/pages/Contact.jsx
import React, { useState } from "react";
import { MapPinIcon, EnvelopeIcon, PhoneIcon, ClockIcon } from "@heroicons/react/24/outline";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      alert("Form submitted successfully!");
      // You can handle backend submission here
    }
  };

  return (
    <section className="bg-gradient-to-r from-white via-blue-50 to-blue-100 py-20 pt-28">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Contact Form */}
        <div>
          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            We would love to hear from you
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <textarea
                name="message"
                placeholder="Your Message (Optional)"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition duration-300 w-full font-semibold"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div>
          <h2 className="text-3xl font-bold text-blue-900 mb-6">Reach us</h2>
          <ul className="space-y-6 text-gray-700">
            <li className="flex items-start gap-4">
              <MapPinIcon className="w-6 h-6 text-blue-600" />
              <span>
                B2/8, SBM Layout, Anthivadi, Hosur, Tamil Nadu 635109, India
              </span>
            </li>
            <li className="flex items-center gap-4">
              <EnvelopeIcon className="w-6 h-6 text-blue-600" />
              <a href="mailto:info@sakthidentalclinic.in" className="hover:underline">
                info@sakthidentalclinic.in
              </a>
            </li>
            <li className="flex items-center gap-4">
              <PhoneIcon className="w-6 h-6 text-blue-600" />
              <span>
                +91 9862890897 / +91 9363298118
              </span>
            </li>
            <li className="flex items-center gap-4">
              <ClockIcon className="w-6 h-6 text-blue-600" />
              <span className="font-semibold">Sunday to Saturday: 9am to 8pm</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;
