import React, { useState } from 'react';
import {RegionscardData} from "../../../utils/Data"


const Regions = () => {
  const handleCardClick = (region) => {
    // This function will be called when a card is clicked.
    // You can use this to navigate to a new page or show a modal.
    console.log(`Clicked on ${region.title}`);
    // Example: Redirect to a new page
    // window.location.href = `/regions/${region.id}`;
  };

  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
          Kenya's Investment Regions
        </h2>
        <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
          Explore the diverse regions of Kenya, each offering unique opportunities for growth and prosperity.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {RegionscardData.map((region) => (
          <div
            key={region.id}
            onClick={() => handleCardClick(region)}
            className="cursor-pointer bg-white rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden"
          >
            <div className="relative">
              <img
                src={region.image}
                alt={region.title}
                className="w-full h-56 object-cover"
                onError={(e) => {
                  e.target.onerror = null; // prevents infinite loop
                  e.target.src = 'https://placehold.co/600x400/E2E8F0/4A5568?text=Image+Unavailable';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold">{region.title}</h3>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-gray-600 text-sm">{region.description}</p>
              <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-500 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300">
                Discover
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Regions;
