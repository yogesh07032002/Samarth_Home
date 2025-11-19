import React from "react";

export const Process = () => {
  const steps = [
    {
      title: "Requirement Gathering",
      desc: "We understand farmer needs through surveys and consultations.",
    },
    {
      title: "Planning & Analysis",
      desc: "Detailed feasibility reports and geo-hydrological surveys.",
    },
    {
      title: "Design & Proposal",
      desc: "Customized irrigation and solar system designs.",
    },
    {
      title: "Implementation",
      desc: "Expert installation of systems and products.",
    },
    {
      title: "Training & Support",
      desc: "Farmer education and ongoing maintenance services.",
    },
  ];

  return (
    <section className="bg-white">
      {/* Hero Banner */}
      <div className="relative">
        <img
          src="/process-banner.jpg"
          alt="Our Process"
          className="w-full h-[300px] md:h-[450px] object-cover"
        />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-60 flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white text-center px-4 drop-shadow-lg">
            Our Process
          </h1>
        </div>
      </div>

      {/* Steps */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-800 text-center mb-12">
          How We Work
        </h2>

        <div className="relative">
          {/* Vertical line for timeline */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-1 bg-blue-200 ml-1"></div>

          <div className="space-y-12 md:space-y-0 md:space-x-12 md:grid md:grid-cols-1 md:relative">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex md:items-start md:relative md:pl-16"
              >
                {/* Circle indicator */}
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 rounded-full bg-blue-700 border-2 border-white shadow-md mt-1"></div>
                </div>

                {/* Step content */}
                <div className="mt-2 md:mt-0">
                  <h3 className="text-xl md:text-2xl font-semibold text-blue-800 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-700 text-lg">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
