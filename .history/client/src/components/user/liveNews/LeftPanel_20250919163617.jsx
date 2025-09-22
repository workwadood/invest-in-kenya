import React from 'react';
import { regions } from '../../../utils/Data';

const LeftPanel = ({ selectedRegion, setSelectedRegion }) => {
  return (
    <div className="bg-gray-100 p-6 rounded-3xl shadow-md md:w-1/3 min-w-[300px] md:min-h-full max-w-sm">
      <h2 className="text-xl font-bold mb-6 text-gray-800 text-center">Select Region & County</h2>
      {regions.map((region) => (
        <div key={region} className="border-b border-gray-200 last:border-b-0 py-4">
          <button
            onClick={() => setSelectedRegion(region.toLowerCase().replace(/ /g, ''))}
            className={`w-full flex justify-between items-center text-left font-medium transition-colors duration-200
              ${selectedRegion === region.toLowerCase().replace(/ /g, '') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}
          >
            {region}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 ml-2 transform transition-transform duration-200"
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
        </div>
      ))}
    </div>
  );
};

export default LeftPanel;
