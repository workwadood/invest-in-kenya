import React from "react";
import { hospitalsData } from "../../../utils/Data";

const categoryColors = {
  Private: "bg-blue-50 text-blue-700 border-blue-200",
  Public: "bg-green-50 text-green-700 border-green-200",
};

const HospitalCard = ({ image, title, category, description }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md overflow-hidden border border-gray-200 transition duration-200 ease-in-out">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900 leading-snug">
            {title}
          </h3>
          <span
            className={`text-xs font-medium px-2 py-1 rounded-full border ${categoryColors[category]}`}
          >
            {category}
          </span>
        </div>
        <p className="text-sm text-gray-600 line-clamp-3">{description}</p>
      </div>
    </div>
  );
};

const HospitalsSection = ({ selectedRegion }) => {
  const hospitals =
    hospitalsData[selectedRegion] || hospitalsData["All Regions"];

  return (
    <div className="bg-gray-100 font-sans antialiased px-6 py-12">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8 text-center">
          Leading Hospitals in Kenya
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hospitals.map((hospital, index) => (
            <HospitalCard
              key={index}
              image={hospital.image}
              title={hospital.title}
              category={hospital.category}
              description={hospital.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HospitalsSection;
