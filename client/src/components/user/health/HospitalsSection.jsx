import React from "react";
import { hospitalsData, Colors } from "../../../utils/Data";
import { FaHospital } from "react-icons/fa";
import HospitalCard from "../../cards/user/HospitalCard";

const HospitalsSection = ({ selectedRegion }) => {
  const hospitals =
    selectedRegion === "All Regions"
      ? Object.values(hospitalsData).flat()
      : hospitalsData[selectedRegion] || [];

  return (
    <div className="bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center gap-3 mb-8">
          <FaHospital
            className="text-2xl md:text-3xl"
            style={{ color: Colors.primary }}
          />
          <h2 className="text-xl md:text-3xl font-extrabold text-gray-900">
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
