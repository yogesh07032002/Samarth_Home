import React from "react";

export const About = () => {
  return (
    <section className="bg-gray-50">

      {/* Hero Banner */}
      <div className="relative">
        <img
          src="/img3.jpg"
          alt="About Samartha"
          className="w-full h-[300px] md:h-[550px] object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white text-center px-4">
            About Samartha
          </h1>
        </div>
      </div>

      {/* Intro Section */}
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gradient-to-r from-green-600 to-blue-500 mb-6">
          Committed to Reliable Solar Solutions & Sustainable Living
        </h2>
        <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          Samartha Home Lighting System is dedicated to providing high-quality, sustainable solar solutions that empower households, offices, and institutions. 
          With years of expertise in solar technology, we ensure efficient backup solutions, uninterrupted electricity, and energy savings for our customers.
        </p>
      </div>

      {/* Experience Highlights */}
      <div className="py-16 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { value: "10+", label: "Years of Expertise" },
            { value: "500+", label: "Homes & Offices Powered" },
            { value: "1000+", label: "Satisfied Customers" },
          ].map((item, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-white shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-5xl font-extrabold text-green-700 mb-2">{item.value}</h3>
              <p className="text-gray-600 text-lg">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Services Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-700 text-center mb-12">
          Our Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {[
            {
              title: "Solar & Renewable Solutions",
              items: [
                "Samartha Home Lighting Solar Inverter Systems",
                "Solar On-Grid, Off-Grid, and Hybrid Systems",
                "Solar Pumps, Street Lights, Dryers, and Cold Storage",
              ],
            },
            {
              title: "Backup & Energy Efficiency",
              items: [
                "LED Lighting, AC Fans, TVs, and Laptop Charging",
                "Reliable Daytime Solar Charging & Nighttime Free Electricity",
                "ISO Certified Products & 25-Year Guarantee on Solar Panels",
              ],
            },
          ].map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
              <h3 className="text-2xl font-semibold text-green-700 mb-4">{service.title}</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-3 text-lg">
                {service.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 text-center mb-12">
            Our Team
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { role: "MD", name: "Priyanka A. Chutke" },
              { role: "CMD", name: "Aashish A. Indurkar" },
              { role: "Assistant Manager", name: "Varsha A. Chawhan" },
              { role: "Product Service Department", name: "Ankush G. Indurkar" },
              { role: "Sales Managers", name: ["Ajay Godhankar", "Milind Meshram", "Rasika Ramteke"] },
              { role: "Servicing Department", name: "Raj Sawale" },
            ].map((member, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 text-center">
                <h3 className="text-xl font-bold text-green-700 mb-2">{member.role}</h3>
                {Array.isArray(member.name) ? (
                  <ul className="text-gray-700 mt-2 space-y-1">
                    {member.name.map((n, i) => <li key={i}>{n}</li>)}
                  </ul>
                ) : (
                  <p className="text-gray-700 mt-2">{member.name}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trusted Solar Partner */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center bg-white p-12 rounded-2xl shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">Trusted Solar Partner</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Samartha is a trusted provider of home and office solar solutions, committed to high-quality products, expert installation, and excellent customer support.
          </p>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl shadow-lg p-12">
          <h3 className="text-3xl font-bold text-blue-800 mb-8 text-center">Our Vision & Mission</h3>
          <p className="text-gray-700 text-lg mb-4">
            <strong>Vision:</strong> To provide sustainable, reliable, and accessible solar energy solutions that empower homes and institutions across India.
          </p>
          <p className="text-gray-700 text-lg">
            <strong>Mission:</strong> Deliver high-quality solar inverters, panels, and backup systems, ensuring uninterrupted electricity, energy savings, and a greener future for our customers.
          </p>
        </div>
      </div>

      {/* Contact & Support */}
      <div className="bg-green-50 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-8">Contact & Support</h2>
          <p className="text-gray-700 mb-10 text-lg leading-relaxed">
            Our team is ready to assist you with product inquiries, installations, and after-sales support.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition duration-300">
              <h3 className="text-xl font-semibold text-green-700 mb-3">Office Address</h3>
              <p className="text-gray-700 text-sm">
                Parvatkar Building, 1st Floor, C/o Apsara Hotel, Sai Nagar, Amravati – 444607
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition duration-300">
              <h3 className="text-xl font-semibold text-green-700 mb-3">Contact Numbers</h3>
              <p className="text-gray-700 text-sm">+91 8329538775</p>
              <p className="text-gray-700 text-sm">+91 9158868841</p>
              <p className="text-gray-700 text-sm">+91 9021707972</p>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};
