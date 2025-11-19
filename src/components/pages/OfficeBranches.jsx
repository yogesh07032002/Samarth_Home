import React from "react";

const branches = [
  "Beed District",
  "Parbhani District",
  "Jalna District",
  "Buldhana District",
  "Bilaspur District",
  "Chandrapur District",
  "Dhule District",
  "Amravati District",
  "Sambhaji Nagar District",
];

export default function OfficeBranches() {
  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-center text-blue-700 mb-12">
          Our Office Branches
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {branches.map((branch, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 hover:shadow-2xl transition-transform transform hover:-translate-y-1 duration-300"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                {branch}
              </h2>
              <p className="text-gray-600 text-base">
                We are proudly working here to serve you.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
