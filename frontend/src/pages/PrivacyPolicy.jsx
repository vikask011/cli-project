// src/pages/PrivacyPolicy.jsx
import React from "react";

const PrivacyPolicy = () => {
  return (
    <section className="bg-white py-20 pt-28">
      <div className="max-w-5xl mx-auto px-6 text-gray-800">
        <h1 className="text-3xl font-bold text-blue-900 mb-6">Privacy Policy</h1>
        <p className="mb-6">
          At Sakthi Dental Clinic, we are committed to protecting your privacy. This Privacy Policy
          outlines how we collect, use, store, and disclose information from visitors and users of our
          website.
        </p>

        <h2 className="text-xl font-semibold mt-6">1. Information We Collect</h2>
        <p className="mt-2">
          We may collect personal identification information from users in several ways, including when
          users visit our website, fill out forms (e.g., contact or appointment requests), or engage with
          features, services, or resources on our site.
        </p>
        <ul className="list-disc ml-6 mt-2">
          <li>Name</li>
          <li>Email address</li>
          <li>Phone number</li>
        </ul>
        <p className="mt-2">
          Users can visit our site anonymously. We only collect personal data when it is voluntarily
          submitted. Refusing to provide certain personal information may limit access to some site
          features or services.
        </p>
        <p className="mt-2">
          We may also gather non-personal identification information, such as browser type, device
          details, operating system, internet service provider, and technical data related to user
          interaction with the site.
        </p>

        <h2 className="text-xl font-semibold mt-6">2. Cookies</h2>
        <p className="mt-2">
          Our website may use “cookies” to enhance the user experience. Cookies are small files stored on
          a user’s device for record-keeping purposes and to track preferences or site activity. Users
          can set their browser to refuse cookies or alert them when cookies are being used.
        </p>

        <h2 className="text-xl font-semibold mt-6">3. How We Use Your Information</h2>
        <ul className="list-disc ml-6 mt-2">
          <li>To operate and manage the website</li>
          <li>To improve customer service</li>
          <li>To enhance the website experience</li>
          <li>To communicate via email</li>
        </ul>

        <h2 className="text-xl font-semibold mt-6">4. Data Security</h2>
        <p className="mt-2">
          We implement appropriate security measures to safeguard your personal information from
          unauthorized access, alteration, or destruction.
        </p>

        <h2 className="text-xl font-semibold mt-6">5. Information Sharing</h2>
        <p className="mt-2">
          We do not sell, trade, or rent personal identification information to third parties. We may
          share general demographic data (not linked to any personal information) with trusted partners
          or affiliates.
        </p>

        <h2 className="text-xl font-semibold mt-6">6. Children’s Privacy</h2>
        <p className="mt-2">
          In compliance with the Children’s Online Privacy Protection Act (COPPA), we do not knowingly
          collect personal information from children under the age of 13.
        </p>

        <h2 className="text-xl font-semibold mt-6">7. Changes to This Policy</h2>
        <p className="mt-2">
          Sakthi Dental Clinic may update this Privacy Policy from time to time. Continued use of the site
          following any updates will be deemed as your acceptance.
        </p>

        <h2 className="text-xl font-semibold mt-6">8. Acceptance of Terms</h2>
        <p className="mt-2">
          By using this website, you agree to this policy. If you do not accept our Privacy Policy,
          please do not use our website.
        </p>

        <h2 className="text-xl font-semibold mt-6">9. Contact Us</h2>
        <p className="mt-2">
          Address: B2/8, SBM Layout, Anthivadi, Hosur, Tamil Nadu 635109, India
          <br />
          Email: <a href="mailto:info@sakthidentalclinic.in" className="text-blue-600 hover:underline">info@sakthidentalclinic.in</a>
          <br />
          Phone: +91 9862890897 / +91 9363298118
        </p>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
