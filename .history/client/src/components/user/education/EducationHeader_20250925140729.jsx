import React, { useState } from "react";
import { regions } from "../../../utils/Data"; // import regions

const EducationHeader = () => {
  const [selectedRegion, setSelectedRegion] = useState("All Regions"); // default

  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        {/* Main Content Section */}
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
            Education in {selectedRegion} {/* dynamic heading */}
          </h1>

          {/* Dropdown */}
          <div className="relative inline-block text-left ml-auto">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="inline-flex justify-between items-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none cursor-pointer"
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

export default EducationHeader;
