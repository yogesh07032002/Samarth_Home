import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import React from "react";

// Swiper styles




export const Testimonials = () => {
  const testimonials = [
    {
      name: "Ramesh Shinde",
      role: "Homeowner - Amravati",
      quote:
        "Samartha Solar Inverter keeps our home lit even during long power cuts. Extremely satisfied with the backup and quality!",
    },
    {
      name: "Sneha Patil",
      role: "Shop Owner - Nagpur",
      quote:
        "The installation was smooth, and the inverter powers all essential devices efficiently. Truly reliable and affordable.",
    },
    {
      name: "Suresh Jadhav",
      role: "Office Manager - Amravati",
      quote:
        "We installed Samartha Home Lighting System in our office, and it’s a lifesaver during frequent blackouts. Highly recommend!",
    },
    {
      name: "Priya Deshmukh",
      role: "Resident - Nagpur",
      quote:
        "The solar panel charges during the day and gives free electricity at night. Fantastic product and support from the team!",
    },
    {
      name: "Vijay Pawar",
      role: "Hospital Administrator - Amravati",
      quote:
        "Reliable backup for essential devices like AC fans, lights, and TV. The 25-year guarantee on solar panels is reassuring.",
    },
    {
      name: "Anita Kale",
      role: "Homeowner - Nagpur",
      quote:
        "Excellent product, very easy to use. The team guided us well on the usage and installation. Great customer service!",
    },
  ];

  return (
    <section className="bg-green-50 py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
          Testimonials
        </h2>
        <p className="text-gray-700 max-w-2xl mx-auto mb-10">
          Hear from our customers about how Samartha Home Lighting System keeps
          their homes and offices bright and powered even during outages.
        </p>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition duration-300 p-6 text-left flex flex-col h-full">
                <p className="text-gray-800 italic mb-4">“{item.quote}”</p>
                <div className="mt-auto">
                  <h3 className="text-lg font-semibold text-green-700">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
