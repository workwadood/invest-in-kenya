import React from "react";

const DevelopmentCard = ({ icon, title, description }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-300 transition-colors duration-200 ease-in-out hover:border-green-500">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-green-100 p-3 rounded-full">{icon}</div>
        <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

export default DevelopmentCard;
