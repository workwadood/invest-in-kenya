import React from "react";
import { regions } from "../../../utils/Data"; // same data as education page

const HealthcareSection = ({ selectedRegion, setSelectedRegion }) => {
  return (
    <div className="bg-gray-100 font-sans antialiased px-6 py-12">
      <div className="container mx-auto max-w-5xl text-center">
        {/* Heading */}
        <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 leading-snug mb-6">
          Advancing Healthcare, Empowering Communities
        </h1>

        {/* Subtext */}
        <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8 px-2">
          Explore Kenya's leading hospitals and stay informed with the latest
          developments in our vibrant health sector. Your well-being is our
          priority.
        </p>

        {/* Region Dropdown */}
        <div className="flex justify-center">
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
      </div>
    </div>
  );
};

export default HealthcareSection;
