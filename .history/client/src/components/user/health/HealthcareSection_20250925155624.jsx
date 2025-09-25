import React from 'react';

const HealthcareSection = () => {
  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased p-8 flex items-center justify-center">
      <div className="container mx-auto max-w-4xl text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          Advancing Healthcare, Empowering Communities
        </h1>
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
          Explore Kenya's leading hospitals and stay informed with the latest developments in our vibrant health sector. Your well-being is our priority.
        </p>
        <div className="flex justify-center items-center space-x-4">
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded-md shadow-md transition duration-300 ease-in-out transform hover:scale-105">
            Learn more
          </button>
          <div className="relative inline-block text-left">
            <button className="inline-flex justify-between items-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none">
              All Regions
              <svg className="-mr-1 ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthcareSection;