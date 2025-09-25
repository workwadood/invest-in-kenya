import React from 'react';
import { institutionsData, regions, Colors } from '../../../utils/Data';

const EducationInstitutions = ({ selectedRegion }) => {
  let institutions = [];

  if (selectedRegion === "All Regions") {
    institutions = Object.values(institutionsData).flat();
  } else {
    institutions = institutionsData[selectedRegion] || [];
  }

  return (
    <div className=" bg-white font-sans antialiased mb-6">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-3xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-8">
          Institutions in {selectedRegion}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {institutions.map((institution, index) => (
            <div key={index} className="rounded-lg overflow-hidden border border-green-400 p-4">
              <div className="mb-4 rounded-md overflow-hidden">
                <img 
                  src={institution.image} 
                  alt={institution.name} 
                  className="w-full h-auto object-cover" 
                />
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-900">{institution.name}</h3>
                <span 
                  className="text-white text-xs font-semibold px-2 py-1 rounded-full"
                  style={{ backgroundColor: Colors.primary }}
                >
                  {institution.type}
                </span>
              </div>
              <p className="text-gray-500 text-sm mb-2">{institution.city}</p>
              <p className="text-sm text-gray-700 leading-relaxed">{institution.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EducationInstitutions;
