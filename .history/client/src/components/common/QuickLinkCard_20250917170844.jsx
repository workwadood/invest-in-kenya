import React from 'react';
import { Colors } from '../../utils/Data';

const Card = ({ title, description, icon: Icon, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-gray-100 shadow-sm hover:shadow-md transition-shadow rounded-lg p-6 flex flex-col items-center gap-4 cursor-pointer text-center"
    >
      {/* Icon with primary color */}
      <div className="text-5xl" style={{ color: Colors.primary }}>
        <Icon />
      </div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
};

export default Card;
