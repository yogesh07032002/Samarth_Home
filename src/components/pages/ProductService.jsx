import { FaBatteryFull } from "react-icons/fa";
import React from "react";

const samarthaProduct = {
  title: "Samartha Home Lighting System Solar Inverter",
  icon: <FaBatteryFull />,
  details: [
    "ISO 9001:2015 Certified (Reg. No. 1076938481803)",
    "Backup Options:",
    "3 LED AC Bulbs 9 Watt → 6–7 तास",
    "2 LED AC Bulbs 9 Watt → 7–8 तास",
    "1 LED AC Bulb 9 Watt → 10–12 तास",
    "1 LED TV + 1 LED Bulb 9 Watt → 3–4 तास",
    "1 AC Fan → 5–6 तास",
    "वापरकर्त्याला गरजेनुसार कोणताही एक पर्याय वापरता येतो",
    "दिवसा Solar Panel मधून Battery Charge होऊन रात्री 100% Free Solar Electricity",
    "Package Includes: 1235 VA Inverter, 150 AH Solar Battery, 300 Watt Solar Panel, Charger Controller",
    "Price: ₹6,500",
    "Suitable For: घर, ऑफिस, दुकान, पार्लर, हॉस्पिटल, ग्रामपंचायत, शाळा, शासकीय इमारत आणि इतर ठिकाणांसाठी योग्य",
    "Features: LED Bulbs, DC/AC Fan compatible, Tube Light, TV, Laptop charging, 25-Year Guarantee on Solar Panel, Made in India Product, ISO Certified",
    "Service Office Address: Head Office: Parvatkar Building, 1st Floor, C/o Apsara Hotel, Sai Nagar, Amravati – 444607; Manufacturing Office: Marketing Housing Society, Ground Floor, Dattatray Nagar, Opp. Apna Bhandar, C/o Shitla Mata Mandir, Nagpur – 440009",
    "Contact Numbers: +91 8329538775, +91 9021176720"
  ]
};

const ProductServices = () => {
  return (
    <section className="bg-gradient-to-r from-green-50 to-green-100 py-20 px-6" id="samartha-product">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-center text-gray-800 mb-12">
          Featured Product
        </h2>

        <div className="bg-white border-l-8 border-yellow-500 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
          
          {/* Title & Icon */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start mb-6 gap-4">
            <div className="text-6xl text-yellow-600">{samarthaProduct.icon}</div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center sm:text-left">
              {samarthaProduct.title}
            </h3>
          </div>

          {/* Details */}
          <ul className="text-gray-700 text-sm sm:text-base pl-6 list-disc space-y-2 mb-6">
            {samarthaProduct.details.map((detail, index) => (
              <li key={index}>{detail}</li>
            ))}
          </ul>

          {/* Call to Action */}
          <div className="text-center">
            <a
              href="https://wa.me/918329538775"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-yellow-500 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-yellow-600 transition-colors text-lg"
            >
              Contact Us
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductServices;
