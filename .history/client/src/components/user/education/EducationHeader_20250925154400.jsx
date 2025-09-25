import React from "react";
import { regions } from "../../../utils/Data";

const EducationHeader = ({ selectedRegion, setSelectedRegion }) => {
  return (
    <div className="bg-white font-sans antialiased p-4 sm:p-6 md:p-8">
      <div className="container mx-auto max-w-7xl flex flex-col md:flex-row md:items-center md:space-x-4">
        {/* Heading */}
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-4 md:mb-0">
          Education in {selectedRegion}
        </h1>

        {/* Dropdown */}
        <div className="relative md:ml-auto w-full sm:w-auto">
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="block w-full sm:w-auto rounded-md border border-gray-300 shadow-sm px-3 sm:px-4 py-2 bg-white text-sm sm:text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none cursor-pointer"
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
  );
};

export default EducationHeader;
