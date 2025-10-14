import React, { useCallback } from "react";
import {
  regionCountyData,
  Colors,
  REGION_DISPLAY_NAMES,
} from "../../../utils/Data";

const getRegionName = (key) => REGION_DISPLAY_NAMES[key] || key;

const LeftPanel = ({
  selectedRegion,
  setSelectedRegion,
  selectedCounty,
  setSelectedCounty,
}) => {
  const handleRegionClick = useCallback(
    (region) => {
      if (selectedRegion === region) {
        setSelectedRegion(null);
        setSelectedCounty(null);
      } else {
        setSelectedRegion(region);
        setSelectedCounty(null);
      }
    },
    [selectedRegion, setSelectedRegion, setSelectedCounty]
  );

  const handleCountyClick = useCallback(
    (county) => {
      setSelectedCounty(selectedCounty === county ? null : county);
    },
    [selectedCounty, setSelectedCounty]
  );

  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl min-w-[300px] max-w-sm h-full">
      <h2 className="text-xl font-bold mb-6 text-gray-800 text-center">
        Select Region & County
      </h2>
      <div className="space-y-1">
        {Object.keys(regionCountyData).map((regionKey) => {
          const isRegionSelected = selectedRegion === regionKey;

          return (
            <div
              key={regionKey}
              className="border border-gray-100 rounded-lg overflow-hidden"
            >
              {/* Region Button */}
              <button
                onClick={() => handleRegionClick(regionKey)}
                style={{
                  backgroundColor: isRegionSelected ? Colors.primary : "white",
                  color: isRegionSelected ? "white" : "inherit",
                }}
                className={`w-full flex justify-between items-center text-left px-4 py-3 font-semibold transition-all duration-200 ${
                  !isRegionSelected ? "text-gray-700 hover:bg-gray-50" : ""
                }`}
              >
                {getRegionName(regionKey)}
                <span className="text-lg font-normal ml-2">
                  {isRegionSelected ? "−" : "+"}
                </span>
              </button>

              {/* Counties List */}
              {isRegionSelected && (
                <div className="bg-gray-50/70 p-1">
                  {regionCountyData[regionKey].map((county) => {
                    const isCountySelected = selectedCounty === county;

                    return (
                      <button
                        key={county}
                        onClick={() => handleCountyClick(county)}
                        style={{
                          backgroundColor: isCountySelected
                            ? `${Colors.primary}1A` // light tint
                            : "transparent",
                          color: isCountySelected ? Colors.primary : "#4B5563", // gray-600
                        }}
                        className="w-full text-left pl-8 pr-4 py-2 text-sm transition-colors duration-200 rounded-md block hover:bg-white hover:text-[var(--primary-color)]"
                      >
                        {county}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LeftPanel;
