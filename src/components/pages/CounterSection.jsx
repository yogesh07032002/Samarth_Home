import React from "react";

export const CounterSection = () => {
  return (
    <section className="relative bg-gradient-to-b from-green-50 to-white py-16 sm:py-20 border-t border-gray-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">

        {/* Decorative Quote Icon */}
        <div className="flex justify-center mb-4 sm:mb-6">
          <span className="text-green-600 text-4xl sm:text-5xl opacity-60">❝</span>
        </div>

        {/* Main Quote */}
        <h2 className="text-lg sm:text-2xl md:text-4xl lg:text-5xl font-bold text-green-700 leading-snug sm:leading-relaxed drop-shadow-sm">
          “मिनी सोलर सिस्टम लगवा लो घर पर —
          <br className="hidden md:block" />
          बिजली रहे या न रहे, आपका घर हमेशा रोशन रहे।” 
        </h2>

        {/* Divider Line */}
        <div className="w-20 h-1 bg-green-600 mx-auto mt-6 sm:mt-8 rounded-full"></div>

        {/* Small Subtext */}
        <p className="text-gray-600 mt-4 sm:mt-6 text-base sm:text-lg md:text-xl max-w-2xl sm:max-w-3xl mx-auto leading-relaxed">
          भरोसेमंद, किफायती और लगातार बिजली समाधान —  
          <span className="font-semibold text-green-700"> आपके घर के लिए।</span>
        </p>

      </div>
    </section>
  );
};
