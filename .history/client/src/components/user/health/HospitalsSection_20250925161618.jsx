import React from "react";
import { hospitalsData, Colors } from "../../../utils/Data"; // your data file
import { FaHospital } from "react-icons/fa";

const HospitalCard = ({ image, title, category, description }) => (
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
  

const HospitalsSection = ({ selectedRegion }) => {
  const hospitals =
    selectedRegion === "All Regions"
      ? Object.values(hospitalsData).flat()
      : hospitalsData[selectedRegion] || [];

  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center gap-3 mb-8">
          {/* Hospital Icon */}
          <FaHospital
            className="text-2xl md:text-3xl"
            style={{ color: Colors.primary }}
          />

          {/* Dynamic Heading */}
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
            {selectedRegion === "All Regions"
              ? "Leading Hospitals in Kenya"
              : `Hospitals in ${selectedRegion}`}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
