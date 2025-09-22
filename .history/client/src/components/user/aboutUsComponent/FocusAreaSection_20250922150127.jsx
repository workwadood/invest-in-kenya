// FocusArea.jsx
import React from "react";
import { areas } from "../../../utils/Data";
import FocusAreaCard from "../../../components/common/cards/FocusAreaCard";

export const FocusArea = () => {
  const handleExploreClick = (area) => {
    alert(`You clicked Explore for ${area.title}!`);
  };

  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-8 sm:mb-12">
          Our Focus Area
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area, index) => (
            <FocusAreaCard
              key={index}
              area={area}
              onExploreClick={handleExploreClick}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FocusArea;
