import React from 'react';

const OpportunityCard = ({ title, county, description, image }) => {
  return (
    <div className="bg-white rounded-xl shadow-md border border-green-200 overflow-hidden">
      <div className="h-48">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
        <p className="text-sm font-medium text-gray-500 mb-4">{county}</p>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default OpportunityCard;