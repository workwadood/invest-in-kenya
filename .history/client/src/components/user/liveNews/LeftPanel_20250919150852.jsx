import React from 'react';

const regions = [
  { name: 'Northern Region', counties: ['Turkana', 'Marsabit', 'Wajir', 'Garissa', 'Mandera'] },
  { name: 'Coast Region', counties: ['Mombasa', 'Kwale', 'Kilifi', 'Tana River', 'Lamu', 'Taita-Taveta'] },
  { name: 'Lake Region', counties: ['Kisumu', 'Homa Bay', 'Migori', 'Kisii', 'Nyamira'] },
  { name: 'Rift Valley Region', counties: ['Nakuru', 'Narok', 'Baringo', 'Uasin Gishu', 'Eldoret'] },
  { name: 'Nairobi Region', counties: ['Nairobi'] },
  { name: 'Mountain Region', counties: ['Nyeri', 'Murang\'a', 'Kiambu', 'Kirinyaga', 'Nyandarua'] },
];

const LeftPanel = ({ activeRegion, setActiveRegion }) => (
  <div className="w-full lg:w-1/4 p-4 lg:p-8 bg-gray-50 border-r border-gray-200">
    <h3 className="text-lg font-semibold text-gray-700 mb-4">Select Region & County</h3>
    <div className="flex flex-col gap-2">
      {regions.map(region => (
        <div key={region.name} className="flex flex-col">
          <button
            onClick={() => setActiveRegion(activeRegion === region.name ? null : region.name)}
            className={`flex justify-between items-center w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors
              ${activeRegion === region.name
                ? 'bg-blue-100 text-blue-600 font-bold'
                : 'bg-white text-gray-700 hover:bg-gray-100'
              }
            `}
          >
            <span>{region.name}</span>
            <span>{activeRegion === region.name ? '▲' : '▼'}</span>
          </button>
          {activeRegion === region.name && (
            <div className="mt-2 pl-4 flex flex-col gap-1">
              {region.counties.map(county => (
                <div key={county} className="py-1 px-3 text-xs text-gray-600 hover:bg-gray-100 rounded cursor-pointer">
                  {county}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
);

export default LeftPanel;