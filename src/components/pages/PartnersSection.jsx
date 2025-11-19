import { FaBolt, FaCertificate, FaFlag, FaShieldAlt } from "react-icons/fa";

import React from "react";

export default function PartnersSection() {
  const partners = [
    {
      icon: <FaShieldAlt className="text-green-600 w-12 h-12 mb-3" />,
      title: "MNRE Approved Vendor",
      description: "Reliable and government-recognized solar vendor."
    },
    {
      icon: <FaCertificate className="text-green-600 w-12 h-12 mb-3" />,
      title: "ISO 9001:2015 Certified",
      description: "High-quality standards in manufacturing & service."
    },
    {
      icon: <FaFlag className="text-green-600 w-12 h-12 mb-3" />,
      title: "Made in India Product",
      description: "Proudly manufactured and tested in India."
    },
    {
      icon: <FaBolt className="text-green-600 w-12 h-12 mb-3" />,
      title: "Samartha Solar Inverter & Battery",
      description: "Reliable power solutions for uninterrupted electricity."
    },
  ];

  return (
    <section className="bg-green-50 py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-green-700 mb-12">
          Our Trusted Certifications & Partners
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              {partner.icon}
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
                {partner.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {partner.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
