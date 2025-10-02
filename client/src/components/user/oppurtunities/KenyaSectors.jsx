// src/pages/Sectors/KenyaSectors.jsx
import React, { useState } from "react";
import { sectorData, Colors } from "../../../utils/Data";
import { regions } from "../../../utils/Data";
import SectorCard from "../../common/cards/SectorCard";
import { Link } from "react-router-dom";
import { FiChevronDown } from "react-icons/fi"; // ✅ React Icon for dropdown

const KenyaSectors = () => {
  const [open, setOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("All Regions");

  return (
    <div className="min-h-screen bg-white py-12 px-6 font-sans antialiased">
      <div className="container mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
            Discover the vibrant sectors driving economic growth{" "}
            <br className="hidden md:block" />
            across Kenya&apos;s diverse counties.
          </h1>

          {/* Dropdown */}
          <div className="mt-8 relative inline-block text-left w-full max-w-xs">
            <button
              onClick={() => setOpen(!open)}
              className="inline-flex justify-between w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none"
            >
              {selectedRegion}
              <FiChevronDown
                className={`-mr-1 ml-2 h-5 w-5 transition-transform duration-200 ${
                  open ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            {open && (
              <div className="origin-top-right absolute mt-2 w-full rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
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

        {/* Cards grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sectorData
            .filter((item) =>
              selectedRegion === "All Regions"
                ? true
                : item.region === selectedRegion
            )
            .map((item, index) => (
              <div key={index} className="h-full">
                <SectorCard item={item} />
              </div>
            ))}
        </div>

        {/* CTA button */}
        <div className="text-center mt-12">
          <Link to="/key-opportunities">
            <button
              style={{ backgroundColor: Colors.primary }}
              className="px-6 py-3 text-white font-semibold rounded-lg shadow-md hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-200"
            >
              Explore Key Opportunities
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default KenyaSectors;
