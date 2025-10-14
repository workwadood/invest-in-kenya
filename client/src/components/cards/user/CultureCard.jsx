import React from "react";

const CultureCard = ({ title, description, imageUrl }) => {
  return (
    <div className="flex flex-col h-full rounded-lg overflow-hidden shadow-lg border border-gray-200">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-60 object-cover"
      />
      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
            {title}
          </h3>
          <p className="text-gray-700 leading-relaxed text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default CultureCard;
