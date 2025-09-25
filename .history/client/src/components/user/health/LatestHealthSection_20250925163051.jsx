import React from "react";
import { FiActivity } from "react-icons/fi";
import { developments } from "../../data/healthDevelopments";

const DevelopmentCard = ({ title, date, description }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg hover:border-blue-400 transform hover:scale-[1.02] transition-all duration-200">
      <div className="flex items-center mb-4">
        <div className="bg-blue-100 p-2 rounded-full mr-4">
          <FiActivity className="h-6 w-6 text-blue-500" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-semibold text-gray-900">
            {title}
          </h3>
          <p className="text-xs text-gray-500">{date}</p>
        </div>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
        {description}
      </p>
    </div>
  );
};

const LatestHealthSection = () => {
  return (
    <div className="bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center mb-8">
          <FiActivity className="h-8 w-8 text-blue-500 mr-3" />
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Latest Health Sector Developments
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {developments.map((dev, index) => (
            <DevelopmentCard
              key={index}
              title={dev.title}
              date={dev.date}
              description={dev.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LatestHealthSection;
