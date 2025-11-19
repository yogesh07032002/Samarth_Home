import React from "react";

export const AboutUsSection = () => {
  return (
    <section className="bg-gradient-to-b from-green-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center md:space-x-12">

        {/* Right Side Content */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-green-800 mb-6 leading-snug">
            About Samartha Home Lighting System
          </h2>
          <p className="text-gray-700 text-base sm:text-lg md:text-lg mb-4 leading-relaxed">
            Samartha Home Lighting System is an ISO 9001:2015 certified brand providing advanced solar inverters with installation. Our products ensure your home and business remain illuminated even during power cuts, offering reliable, eco-friendly, and cost-effective solar solutions.
          </p>
          <p className="text-gray-700 text-base sm:text-lg md:text-lg mb-6 leading-relaxed">
            With our solar inverters, you can enjoy backup options for LED bulbs, fans, TVs, and more, powered by solar energy during the day to provide free electricity at night.
          </p>

          <a
            href="https://wa.me/918329538775"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transition transform hover:scale-105"
          >
            <svg
              className="w-6 h-6 mr-2"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.15-.198.297-.767.967-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.173.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.67-1.611-.916-2.206-.242-.579-.487-.5-.67-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.017-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.098 3.201 5.08 4.487.71.306 1.263.489 1.694.625.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.412.248-.694.248-1.288.173-1.412-.074-.124-.272-.198-.57-.347zM12.05 21.997h-.003a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982 1-3.648-.235-.374a9.86 9.86 0 01-1.51-5.275c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.895 6.991c-.003 5.45-4.437 9.884-9.888 9.884z" />
            </svg>
            Chat on WhatsApp
          </a>
        </div>

        {/* Left Side Image */}
        <div className="w-full md:w-1/2 mb-8 md:mb-0">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/img2.jpg"
              alt="About Samartha Home Lighting System"
              className="w-full h-[350px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover transform transition hover:scale-105"
            />
          </div>
        </div>

      </div>
    </section>
  );
};
