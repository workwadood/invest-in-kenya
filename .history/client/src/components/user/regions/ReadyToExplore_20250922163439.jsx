import React from 'react';

const ReadyToExplore = () => {
  return (
    <div className="bg-gray-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
          Ready to Explore Regions?
        </h2>
        <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
          Your adventure begins here. Plan your unforgettable journey or discover opportunities to make Kenya your home. We're here to guide you every step of the way.
        </p>
        <div className="mt-8">
          <button className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-500 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300">
            Feel free to contact us
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReadyToExplore;