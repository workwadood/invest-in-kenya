import React, { useState } from "react";
import { regions } from "../../../utils/Data";
import { FiChevronDown } from "react-icons/fi"; // ✅ React Icon for dropdown

const BusinessGrowthSection = () => {
  const [open, setOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("All Regions");

  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        {/* Filter by Region Section */}
        <div className="flex items-center space-x-4 mb-12">
          <p className="text-gray-600">Filter by Region</p>
          <div className="relative inline-block text-left">
            <button
              onClick={() => setOpen(!open)}
              className="inline-flex justify-between items-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none"
            >
              {selectedRegion}
              <FiChevronDown
                className={`-mr-1 ml-2 h-5 w-5 transition-transform duration-200 ${
                  open ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            {open && (
              <div className="absolute mt-2 w-full rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                <div className="py-1">
                  {regions.map((region, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedRegion(region);
                        setOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      {region}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Content Section */}
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            Business Growth in Kenya
          </h1>
          <p className="text-base md:text-lg text-gray-700 leading-relaxed">
            Kenya offers a dynamic and promising environment for investment and
            business expansion. Understanding the core components of its business
            ecosystem is crucial for success. From regulatory frameworks to
            available incentives, this section provides a comprehensive overview
            designed to guide your journey.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BusinessGrowthSection;
