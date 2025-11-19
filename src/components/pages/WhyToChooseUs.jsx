import { FaBolt, FaCheckCircle, FaHome, FaLightbulb } from "react-icons/fa";

import React from "react";

export const WhyToChooseUsSection = () => {
  const features = [
    {
      icon: <FaBolt className="text-yellow-500 w-10 h-10" />,
      title: "Reliable Solar Backup",
      description:
        "Keep your home and business illuminated during power cuts with our solar inverters and batteries.",
    },
    {
      icon: <FaLightbulb className="text-green-600 w-10 h-10" />,
      title: "Multiple Backup Options",
      description:
        "Supports LED bulbs, fans, TVs, and more, with options tailored to your household needs.",
    },
    {
      icon: <FaHome className="text-blue-700 w-10 h-10" />,
      title: "Wide Application",
      description:
        "Ideal for homes, offices, shops, parlors, hospitals, schools, and government buildings.",
    },
    {
      icon: <FaCheckCircle className="text-green-800 w-10 h-10" />,
      title: "Certified Quality",
      description:
        "ISO 9001:2015 certified products, 25-year guarantee on solar panels, and made in India.",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-green-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-green-800 mb-12">
          Why Choose Samartha Home Lighting System
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center transform transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-xl sm:text-2xl font-semibold text-green-700 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-700 text-sm sm:text-base">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
