import React, { useState } from 'react';
import { initiatives } from '../../../utils/Data';

const GovernmentInitiativeSection = () => {
  const [activeInitiative, setActiveInitiative] = useState(null);

  const handleToggle = (index) => {
    setActiveInitiative(activeInitiative === index ? null : index);
  };

  return (
    <div className="bg-white font-sans antialiased px-4 sm:px-6 lg:px-8 py-8">
      <div className="container mx-auto max-w-7xl">
        {/* Government Initiatives Section */}
        <div className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center sm:text-left">
            Government Initiatives
          </h2>
          <div className="space-y-4">
            {initiatives.map((initiative, index) => (
              <div
                key={index}
                className="border-b border-gray-200 rounded-md overflow-hidden"
              >
                <button
                  className="flex justify-between items-center w-full py-3 sm:py-4 px-2 sm:px-4 text-left font-semibold text-gray-900 hover:bg-gray-50"
                  onClick={() => handleToggle(index)}
                >
                  <span className="text-sm sm:text-base md:text-lg">
                    {initiative.title}
                  </span>
                  <svg
                    className={`h-4 w-4 sm:h-5 sm:w-5 transform transition-transform duration-300 ${
                      activeInitiative === index ? "rotate-180" : ""
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                {activeInitiative === index && (
                  <p className="pb-4 px-2 sm:px-4 text-gray-700 text-sm sm:text-base leading-relaxed">
                    {initiative.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GovernmentInitiativeSection;
