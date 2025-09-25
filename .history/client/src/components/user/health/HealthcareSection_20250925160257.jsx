import React from "react";
import { regions, healthcareData } from "../../../utils/Data"; // add healthcareData like institutionsData

const HealthcareSection = ({ selectedRegion, setSelectedRegion }) => {
  // Filter hospitals by region
  const hospitals =
    selectedRegion === "All Regions"
      ? Object.values(healthcareData).flat()
      : healthcareData[selectedRegion] || [];

  return (
    <div className="bg-gray-100 font-sans antialiased px-6 py-12">
      <div className="container mx-auto max-w-6xl text-center">
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-snug mb-6">
          Advancing Healthcare, Empowering Communities
        </h1>

        {/* Subtext */}
        <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8 px-2">
          Explore Kenya's leading hospitals and stay informed with the latest
          developments in our vibrant health sector. Your well-being is our priority.
        </p>

        {/* Region Dropdown */}
        <div className="flex justify-center mb-10">
          <div className="relative w-full max-w-xs">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-2 text-sm md:text-base text-gray-700 shadow-sm focus:outline-none cursor-pointer hover:bg-gray-50"
            >
              {regions.map((region, idx) => (
                <option key={idx} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Hospital Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hospitals.map((hospital, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 hover:shadow-md transition"
            >
              <img
                src={hospital.image}
                alt={hospital.name}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-900">
                {hospital.name}
              </h3>
              <p className="text-sm text-gray-500 mb-2">{hospital.city}</p>
              <p className="text-sm text-gray-600">{hospital.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HealthcareSection;
