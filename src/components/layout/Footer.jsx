import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";

import { Link } from "react-router-dom";
import React from "react";

export const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold text-green-800 mb-4">QUICK LINKS</h3>
          <ul className="space-y-2 text-gray-700">
            <li><Link to="/" className="hover:text-green-700">Home</Link></li>
            <li><Link to="/about" className="hover:text-green-700">About</Link></li>
            <li><Link to="/services" className="hover:text-green-700">Services</Link></li>
            <li><Link to="/process" className="hover:text-green-700">Process</Link></li>
            <li><Link to="/contact" className="hover:text-green-700">Contact</Link></li>
          </ul>
        </div>

        {/* Updated Services */}
        <div>
          <h3 className="text-lg font-bold text-green-800 mb-4">OUR SERVICES</h3>
          <ul className="space-y-2 text-gray-700">
            <li><Link to="/offgrid-solar" className="hover:text-green-700">Off-Grid Solar System</Link></li>
            <li><Link to="/mini-solar-system" className="hover:text-green-700">Mini Solar System</Link></li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="text-lg font-bold text-green-800 mb-4">CONTACT US</h3>

          {/* Updated Addresses */}
          <p className="text-gray-700 text-sm mb-4">
            <strong>Head Office:</strong><br />
            Parvatkar Building, 1st Floor, C/o Apsara Hotel,<br />
            Sai Nagar, Amravati – 444607
          </p>

          <p className="text-gray-700 text-sm mb-4">
            <strong>Manufacturing Office:</strong><br />
            Marketing Housing Society, Ground Floor, Dattatray Nagar,<br />
            Opp. Apna Bhandar, C/o Shitla Mata Mandir,<br />
            Nagpur – 440009
          </p>

          {/* Contact Info */}
          <p className="text-gray-700 text-sm">
            Phone:{" "}
            <a href="tel:+919021707972" className="hover:text-green-700">+91 9021707972</a>{" "}
            / <a href="tel:+919158868841" className="hover:text-green-700">+91 9158868841</a>
             / <a href="tel:+918329538775" className="hover:text-green-700">+91 8329538775</a>
          </p>

         

          {/* Social Icons */}
          <div className="flex space-x-4 mt-4 text-green-800">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-700">
              <FaFacebookF />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-700">
              <FaLinkedinIn />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-600">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-green-800 text-white text-center text-sm py-3">
        © {new Date().getFullYear()}  Samartha Home Lighting System | Registered with Government of India | All rights reserved.
      </div>
    </footer>
  );
};
