import React from 'react';

const LeftPanel = ({ selectedRegion, setSelectedRegion }) => {
  const regions = [
    'Northern Region',
    'Coast Region',
    'Lake Region',
    'Rift Valley Region',
    'Nairobi Region',
    'Mountain Region'
  ];

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm md:w-1/4 min-w-[250px] md:min-h-full">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Select Region & County</h2>
      {regions.map((region) => (
        <div key={region} className="border-b last:border-b-0 py-3">
          <button
            onClick={() => setSelectedRegion(region.toLowerCase().replace(/ /g, ''))}
            className="w-full flex justify-between items-center text-left text-gray-700 font-medium hover:text-blue-600 transition-colors duration-200"
          >
            {region}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 ml-2 transform transition-transform duration-200"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
};

export default LeftPanel;
