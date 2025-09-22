// FocusArea.jsx
import React from "react";
import { areas, Colors } from "../../../utils/Data";
import * as FiIcons from "react-icons/fi";

export const FocusArea = () => {
  const handleExploreClick = (area) => {
    alert(`You clicked Explore for ${area.title}!`);
  };

  return (
    <div className="bg-gray-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">
          Our Focus Area
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area, index) => {
            const IconComponent = FiIcons[area.icon]; // string -> component
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center transition-transform transform hover:scale-105 duration-300"
              >
                {IconComponent && (
                  <IconComponent
                    className="h-10 w-10 mb-4"
                    style={{ color: Colors.primary }} // e.g. "#3b82f6"
                  />
                )}
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {area.title}
                </h3>
                <p className="text-gray-600 mb-4">{area.description}</p>
                <button
                  className="px-6 py-2 border border-blue-500 rounded-full font-medium hover:bg-blue-500 hover:text-white transition-colors duration-300" style={{ color: Colors.primary }}
                  onClick={() => handleExploreClick(area)}
                >
                  Explore
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FocusArea;
