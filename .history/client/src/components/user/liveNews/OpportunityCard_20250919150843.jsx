import React from 'react';

const OpportunityCard = ({ title, county, description, image }) => (
  <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
    <div className="h-48">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover"
      />
    </div>
    <div className="p-4">
      <h3 className="text-sm font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-xs font-medium text-gray-500 mb-2">{county}</p>
      <p className="text-gray-600 text-xs">{description}</p>
    </div>
  </div>
);

export default OpportunityCard;