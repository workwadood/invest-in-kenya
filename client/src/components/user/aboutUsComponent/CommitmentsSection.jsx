import React from "react";
import { missionText, visionText, values, Colors } from "../../../utils/Data";
import { FiLock, FiUsers, FiZap } from "react-icons/fi";

// map string names to actual components
const iconMap = {
  FiLock: <FiLock className="h-10 w-10" style={{ color: Colors.primary }} />,
  FiUsers: <FiUsers className="h-10 w-10" style={{ color: Colors.primary }} />,
  FiZap: <FiZap className="h-10 w-10" style={{ color: Colors.primary }} />,
};

const CommitmentsSection = () => {
  return (
    <div className="bg-blue-50 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-8 sm:mb-12">
          Our Commitments & Core Values
        </h2>

        {/* Mission and Vision Section */}
        <div className="flex flex-col md:flex-row justify-center items-start md:space-x-12 space-y-8 md:space-y-0 text-left mb-12 sm:mb-16">
          <div className="flex-1 max-w-lg">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4">
              Our Mission
            </h3>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {missionText}
            </p>
          </div>
          <div className="flex-1 max-w-lg">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4">
              Our Vision
            </h3>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {visionText}
            </p>
          </div>
        </div>

        <hr className="border-t border-gray-300 w-full max-w-4xl mx-auto mb-12 sm:mb-16" />

        {/* Core Values Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center bg-white rounded-xl shadow-sm p-6 transition-transform transform hover:scale-105 duration-300"
            >
              <div className="p-3 mb-3 sm:mb-4">{iconMap[value.icon]}</div>
              <h4 className="text-lg sm:text-xl font-semibold text-gray-800 mb-1 sm:mb-2">
                {value.title}
              </h4>
              <p className="text-xs sm:text-sm md:text-base text-gray-600 max-w-xs">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommitmentsSection;
