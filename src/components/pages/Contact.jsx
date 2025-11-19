import React from "react";

export const Contact = () => {
  return (
    <section className="bg-white relative">
      {/* Hero Banner */}
      <div className="relative">
        <img
          src="/contact-banner.jpg"
          alt="Contact Aaishwar Agro"
          className="w-full h-[300px] md:h-[400px] object-cover"
        />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-50 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center px-4 drop-shadow-lg">
            Contact Us
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-8 text-center">
          Get in Touch
        </h2>
        <p className="text-center text-gray-700 max-w-2xl mx-auto mb-10">
          We're here to answer your questions and help you get started with our sustainable agriculture and renewable energy solutions.
        </p>

        {/* Contact Form */}
        <form className="bg-gray-50 rounded-lg shadow-md p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                id="name"
                className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                id="email"
                className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="block text-gray-700 mb-2">Message</label>
            <textarea
              id="message"
              rows="5"
              className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded shadow transition transform hover:-translate-y-0.5"
          >
            Send Message
          </button>
        </form>

        {/* Office Info */}
        <div className="mt-12 text-center text-gray-700">
          <h3 className="text-xl font-bold text-blue-800 mb-6">Our Offices</h3>
          <div className="space-y-6">
            <div>
              <p className="font-semibold">Head Office:</p>
              <p>
                Parvatkar Building, 1st Floor, C/o Apsara Hotel,<br />
                Sai Nagar, Amravati – 444607
              </p>
            </div>
            <div>
              <p className="font-semibold">Manufacturing Office:</p>
              <p>
                Marketing Housing Society, Ground Floor, Dattatray Nagar,<br />
                Opp. Apna Bhandar, C/o Shitla Mata Mandir,<br />
                Nagpur – 440009
              </p>
            </div>
            <div>
              <p className="font-semibold">Contact Numbers:</p>
              <p>+91 8329538775, +91 9021707972 +91 9158868841  </p>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="mt-8 rounded overflow-hidden shadow-md">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.123456789!2d74.7654321!3d21.1234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd123456789abcd%3A0xabcdef1234567890!2sAaishwar%20Agro!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Aaishwar Agro Map"
          ></iframe>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/919158868841"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-lg flex items-center justify-center z-50"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.15-.198.297-.767.967-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.173.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.67-1.611-.916-2.206-.242-.579-.487-.5-.67-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.017-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.098 3.201 5.08 4.487.71.306 1.263.489 1.694.625.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.412.248-.694.248-1.288.173-1.412-.74.124-.938-.198-1.236-.347z" />
        </svg>
      </a>
    </section>
  );
};
