import { Link } from "react-router-dom";
import React from "react";

export const HeroSection = () => {
  return (
    <section className="relative w-full mt-0">

      {/* Background */}
      <div className="relative w-full h-[200px] sm:h-[260px] md:h-[420px] lg:h-[700px]">
        <img
          src="/img1.jpg"
          alt="Samartha Home Lighting System Banner"
          className="w-full h-full object-cover object-center"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 md:bg-gradient-to-b md:from-black/60 md:via-black/40 md:to-black/60 flex flex-col items-center justify-center text-center px-4 sm:px-6">

          {/* Title */}
          <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-6xl font-extrabold text-white drop-shadow-lg mb-2 sm:mb-3">
            Samartha Home Lighting System
          </h1>

          {/* Description */}
          <p className="text-xs sm:text-sm md:text-lg lg:text-2xl text-gray-200 max-w-xl sm:max-w-2xl md:max-w-3xl leading-relaxed mb-4 sm:mb-6">
            ISO 9001:2015 Certified Company <br className="hidden md:block" />
            Reliable solar inverters with backup options for uninterrupted electricity.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">

            {/* Quote Button */}
            <Link
              to="/contact"
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2.5 px-5 sm:py-3 sm:px-6 rounded-lg sm:rounded-xl shadow-lg transition transform hover:scale-105 w-full sm:w-auto text-sm sm:text-base"
            >
              Get a Free Quote
            </Link>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/918329538775"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 px-5 sm:py-3 sm:px-6 rounded-lg sm:rounded-xl shadow-lg transition transform hover:scale-105 flex items-center justify-center space-x-2 w-full sm:w-auto text-sm sm:text-base"
            >
              <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.15-.198.297-.767.967-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.173.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.67-1.611-.916-2.206-.242-.579-.487-.5-.67-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.017-1.04 2.479s1.065 2.876 1.213 3.074c.149 .198 2.098 3.201 5.08 4.487.71 .306 1.263 .489 1.694 .625.712 .226 1.36 .194 1.872 .118.571 -.085 1.758 -.719 2.006 -1.412.248 -.694 .248 -1.288 .173 -1.412 -.074 -.124 -.272 -.198 -.57 -.347zM12.05 21.997h-.003a9.87 9.87 0 01-5.031 -1.378l-.361 -.214 -3.741 .982 1 -3.648 -.235 -.374a9.86 9.86 0 01-1.51 -5.275c.001 -5.45 4.436 -9.884 9.888 -9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.895 6.991c-.003 5.45 -4.437 9.884 -9.88 9.884z" />
              </svg>
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
