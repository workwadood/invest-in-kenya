import React from 'react';

const Card = ({ title, description, icon: Icon }) => {
  return (
    <div className="bg-white shadow-sm hover:shadow-md transition-shadow rounded-lg p-4 flex flex-col items-start gap-2 cursor-pointer">
      <div className="text-blue-600 text-3xl">
        <Icon /> {/* Render the passed component */}
      </div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
};

export default Card;
