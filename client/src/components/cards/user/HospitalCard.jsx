import React from "react";

const HospitalCard = ({ image, title, category, description }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-green-500 hover:shadow-lg transition duration-200 ease-in-out">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900 leading-snug">
            {title}
          </h3>
          <span className="text-xs font-semibold px-2 py-1 rounded-full border border-gray-300">
            {category}
          </span>
        </div>
        <p className="text-sm text-gray-600 line-clamp-3">{description}</p>
      </div>
    </div>
  );
};

export default HospitalCard;
