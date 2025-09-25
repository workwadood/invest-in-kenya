import React from 'react';
import {regions} from "../../../utils/Data";

const BusinessGrowthSection = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        {/* Filter by Region Section */}
        <div className="flex items-center space-x-4 mb-12">
          <p className="text-gray-600">Filter by Region</p>
          <div className="relative inline-block text-left">
            <button className="inline-flex justify-between items-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none">
              All Regions
              <svg className="-mr-1 ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {/* Main Content Section */}
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            Business Growth in Kenya
          </h1>
          <p className="text-base md:text-lg text-gray-700 leading-relaxed">
            Kenya offers a dynamic and promising environment for investment and business expansion. Understanding the core components of its business ecosystem is crucial for success. From regulatory frameworks to available incentives, this section provides a comprehensive overview designed to guide your journey.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BusinessGrowthSection;