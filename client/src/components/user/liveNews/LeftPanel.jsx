import React from "react";
import { regionCountyData } from "../../../utils/Data";

const LeftPanel = ({
  selectedRegion,
  setSelectedRegion,
  selectedCounty,
  setSelectedCounty,
}) => {
  const getRegionName = (key) => {
    switch (key) {
      case "northernregion":
        return "Northern Region";
      case "coastregion":
        return "Coast Region";
      case "lakeregion":
        return "Lake Region";
      case "riftvalleyregion":
        return "Rift Valley Region";
      case "nairobregion":
        return "Nairobi Region";
      case "mountainregion":
        return "Mountain Region";
      default:
        return "";
    }
  };

  const handleRegionClick = (region) => {
    // toggle region, reset county if region changes
    if (selectedRegion === region) {
      setSelectedRegion(null);
      setSelectedCounty(null);
    } else {
      setSelectedRegion(region);
      setSelectedCounty(null);
    }
  };

  return (
    <div className="bg-gray-100 p-6 rounded-3xl shadow-md min-w-[300px] max-w-sm h-full">
      <h2 className="text-xl font-bold mb-6 text-gray-800 text-center">
        Select Region & County
      </h2>
      {Object.keys(regionCountyData).map((regionKey) => (
        <div
          key={regionKey}
          className="border-b border-gray-200 last:border-b-0"
        >
          <button
            onClick={() => handleRegionClick(regionKey)}
            className={`w-full flex justify-between items-center text-left py-4 font-medium transition-colors duration-200 ${
              selectedRegion === regionKey
                ? "text-blue-600 bg-gray-200"
                : "text-gray-700 hover:text-blue-600"
            }`}
          >
            {getRegionName(regionKey)}
            <span>{selectedRegion === regionKey ? "-" : "+"}</span>
          </button>

          {/* Show counties only if this region is selected */}
          {selectedRegion === regionKey && (
            <div className="bg-white">
              {regionCountyData[regionKey].map((county) => (
                <button
                  key={county}
                  className={`w-full text-left pl-6 py-2 text-sm transition-colors duration-200 ${
                    selectedCounty === county
                      ? "text-blue-600 font-semibold"
                      : "text-gray-600 hover:text-blue-600"
                  }`}
                  onClick={() => setSelectedCounty(county)}
                >
                  {county}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default LeftPanel;
