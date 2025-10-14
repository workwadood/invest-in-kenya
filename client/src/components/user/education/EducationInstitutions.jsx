import React from "react";
import { institutionsData, Colors } from "../../../utils/Data";

const EducationInstitutions = ({ selectedRegion }) => {
  let institutions = [];

  if (selectedRegion === "All Regions") {
    institutions = Object.values(institutionsData).flat();
  } else {
    institutions = institutionsData[selectedRegion] || [];
  }

  return (
    <div className="bg-white font-sans antialiased mb-6 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* Section Heading */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight mb-6 sm:mb-8 text-center sm:text-left">
          Institutions in {selectedRegion}
        </h2>

        {/* Grid of Institutions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {institutions.map((institution, index) => (
            <div
              key={index}
              className="rounded-lg overflow-hidden border border-green-400 p-4 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Image */}
              <div className="mb-4 rounded-md overflow-hidden">
                <img
                  src={institution.image}
                  alt={institution.name}
                  className="w-full h-40 sm:h-48 md:h-56 lg:h-48 object-cover"
                />
              </div>

              {/* Type + Name */}
              <div className="mb-2">
                <span
                  className="text-white text-xs sm:text-sm font-semibold px-2 py-1 rounded-full inline-block mb-2"
                  style={{ backgroundColor: Colors.primary }}
                >
                  {institution.type}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-snug">
                  {institution.name}
                </h3>
              </div>

              {/* City */}
              <p className="text-gray-500 text-xs sm:text-sm mb-2">
                {institution.city}
              </p>

              {/* Description */}
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {institution.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EducationInstitutions;
