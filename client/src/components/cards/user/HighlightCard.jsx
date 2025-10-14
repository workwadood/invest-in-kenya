import React from "react";

const HighlightCard = ({ category, value, description }) => {
  return (
    <div className="bg-white rounded-lg p-6 border border-green-500 flex flex-col items-center text-center transition-colors duration-200 ease-in-out hover:shadow-md">
      <h3 className="text-sm font-semibold text-green-500 mb-2">{category}</h3>
      <p className="text-3xl font-bold text-gray-900 mb-2">{value}</p>
      <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
    </div>
  );
};

export default HighlightCard;
