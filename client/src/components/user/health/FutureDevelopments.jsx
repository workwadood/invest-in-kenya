import React from "react";
import { futureDevelopments } from "../../../utils/Data";
import {
  FaStethoscope,
  FaHospitalUser,
  FaHeartbeat,
  FaPills,
  FaUserMd,
  FaClinicMedical,
} from "react-icons/fa";
import DevelopmentCard from "../../cards/user/DevelopmentCard";

const icons = [
  <FaStethoscope className="text-green-500 text-2xl" />,
  <FaHospitalUser className="text-green-500 text-2xl" />,
  <FaHeartbeat className="text-green-500 text-2xl" />,
  <FaPills className="text-green-500 text-2xl" />,
  <FaUserMd className="text-green-500 text-2xl" />,
  <FaClinicMedical className="text-green-500 text-2xl" />,
];

const FutureDevelopments = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center mb-8">
          <FaStethoscope className="h-8 w-8 text-green-500 mr-4" />
          <h2 className="text-xl md:text-4xl font-extrabold text-gray-900">
            Developments in Future
          </h2>
        </div>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-4xl mb-12">
          Discover Kenya's vision for a healthier tomorrow. Explore upcoming
          initiatives and strategic plans to revolutionize our health sector,
          county by county.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {futureDevelopments.map((item, index) => (
            <DevelopmentCard
              key={index}
              icon={icons[index % icons.length]}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FutureDevelopments;
