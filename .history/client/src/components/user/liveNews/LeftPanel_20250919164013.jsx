import React, { useState } from 'react';

const regionCountyData = {
  'northernregion': ['Garissa', 'Wajir', 'Mandera', 'Isiolo', 'Marsabit'],
  'coastregion': ['Mombasa', 'Kwale', 'Kilifi', 'Tana River', 'Lamu', 'Taita'],
  'lakeregion': ['Kisumu', 'Homa Bay', 'Migori', 'Kisii', 'Nyamira'],
  'riftvalleyregion': ['Kakamega', 'Vihiga', 'Bungoma', 'Busia', 'Siaya', 'Kisumu', 'Uasin Gishu', 'Elgeyo Marakwet', 'Nandi', 'Baringo', 'Nakuru', 'Narok', 'Kajiado', 'Kericho', 'Bomet', 'Nairobi'],
  'nairobregion': ['Nairobi'],
  'mountainregion': ['Meru', 'Tharaka-Nithi', 'Embu', 'Kitui', 'Machakos', 'Makueni', 'Nyandarua', 'Nyeri', 'Kirinyaga', 'Muranga', 'Kiambu', 'Laikipia']
};

const LeftPanel = () => {
  const [selectedRegion, setSelectedRegion] = useState(null);

  const handleRegionClick = (region) => {
    setSelectedRegion(selectedRegion === region ? null : region);
  };

  const getRegionName = (key) => {
    switch (key) {
      case 'northernregion': return 'Northern Region';
      case 'coastregion': return 'Coast Region';
      case 'lakeregion': return 'Lake Region';
      case 'riftvalleyregion': return 'Rift Valley Region';
      case 'nairobregion': return 'Nairobi Region';
      case 'mountainregion': return 'Mountain Region';
      default: return '';
    }
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-md min-w-[300px] max-w-sm md:min-h-full">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Select Region & County</h2>
      {Object.keys(regionCountyData).map((regionKey) => (
        <div key={regionKey} className="border-b border-gray-200 last:border-b-0">
          <button
            onClick={() => handleRegionClick(regionKey)}
            className={`w-full flex justify-between items-center text-left py-4 font-medium transition-colors duration-200 ${
              selectedRegion === regionKey ? 'text-blue-600 bg-gray-100' : 'text-gray-700 hover:text-blue-600'
            }`}
          >
            {getRegionName(regionKey)}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-6 w-6 ml-2 transform transition-transform duration-200 ${selectedRegion === regionKey ? 'rotate-180' : ''}`}
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
          {selectedRegion === regionKey && (
            <div className="bg-white">
              {regionCountyData[regionKey].map((county) => (
                <button
                  key={county}
                  className="w-full text-left pl-6 py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200"
                >
                  {county}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default LeftPanel;