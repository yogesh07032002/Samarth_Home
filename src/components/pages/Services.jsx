import React from "react";

export const Services = () => {
  return (
    <section className="bg-white">
      {/* Hero Banner */}
      <div className="relative">
        <img
          src="/solar-banner.jpg"
          alt="Off-Grid Solar Services"
          className="w-full h-[300px] md:h-[500px] object-cover"
        />
        <div className="absolute inset-0 bg-yellow-700 bg-opacity-60 flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white text-center px-4 drop-shadow-lg">
            Off-Grid Solar Solutions
          </h1>
        </div>
      </div>

      {/* Intro Section */}
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-800 mb-6">
          Reliable Off-Grid Solar Systems for Your Needs
        </h2>
        <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto">
          We provide customized off-grid solar solutions including panels, batteries, inverters, and DC appliances, 
          along with free installation and ongoing support for our clients.
        </p>
      </div>

      {/* Service List */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10">
          
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition duration-300">
            <h3 className="text-2xl md:text-3xl font-bold text-yellow-700 mb-6 border-b-2 border-yellow-200 pb-2">
              Components Available
            </h3>
            <ul className="list-disc list-inside text-gray-700 space-y-3 text-lg md:text-xl">
              <li>Off-Grid Solar Panels: 40W – 600W</li>
              <li>Batteries: 8Ah, 12Ah, 150Ah</li>
              <li>DC Appliances: Fan 12V, Lights 7W / 9W / 12W</li>
              <li>Off-Grid Inverter: 12V, 50VA</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition duration-300">
            <h3 className="text-2xl md:text-3xl font-bold text-yellow-700 mb-6 border-b-2 border-yellow-200 pb-2">
              Additional Services
            </h3>
            <ul className="list-disc list-inside text-gray-700 space-y-3 text-lg md:text-xl">
              <li>Free setup and installation for clients</li>
              <li>Maintenance and troubleshooting support</li>
              <li>Custom system design tailored to your needs</li>
            </ul>
          </div>

        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-yellow-800 mb-4">
          Ready to go solar with our off-grid solutions?
        </h2>
        <p className="text-gray-700 mb-8 max-w-2xl mx-auto text-lg md:text-xl">
          Contact us now for a free consultation and a tailored solar system for your home, farm, or office.
        </p>
        <a
          href="https://wa.me/919529782595"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 md:py-4 md:px-8 rounded-lg shadow-lg inline-flex items-center justify-center transition duration-300"
        >
          Chat on WhatsApp
        </a>
      </div>
    </section>
  );
};
