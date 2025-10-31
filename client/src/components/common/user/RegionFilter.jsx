import React, { useState } from "react";
import { kenyaRegions } from "../../../utils/Data";

const RegionFilter = ({ onFilter }) => {
  const [openRegion, setOpenRegion] = useState(null);

  const toggleRegion = (region) => {
    setOpenRegion(openRegion === region ? null : region);
  };

  return (
    <div className="bg-white p-4 rounded-2xl shadow-md">
      <h2 className="text-lg font-semibold text-gray-900 mb-3">
        Select Region & County
      </h2>
      {Object.entries(kenyaRegions).map(([region, counties]) => (
        <div key={region} className="border-b border-gray-200 py-2">
          <div
            className="flex justify-between items-center cursor-pointer text-gray-800 font-medium hover:text-green-700"
            onClick={() => {
              toggleRegion(region);
              onFilter(region);
            }}
          >
            <span>{region}</span>
            <span>{openRegion === region ? "−" : "+"}</span>
          </div>

          {openRegion === region && (
            <div className="ml-4 mt-2 space-y-1">
              {counties.map((county) => (
                <div
                  key={county}
                  className="text-gray-600 text-sm cursor-pointer hover:text-green-600"
                  onClick={() => onFilter(county)}
                >
                  {county}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default RegionFilter;
