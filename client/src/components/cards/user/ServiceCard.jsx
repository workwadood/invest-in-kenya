import React from "react";

const ServiceCard = ({ category, title, description, imageUrl }) => {
  return (
    <div className="flex flex-col rounded-lg overflow-hidden shadow-lg border border-gray-200">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-48 object-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src =
            "https://placehold.co/600x400/e0e0e0/000000?text=No+Image";
        }}
      />
      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mb-2">
            {category}
          </span>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
          <p className="text-gray-700 leading-relaxed text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
