// KenyaResourcesPage.jsx
import React from 'react';

const KenyaResourcesPage = () => {
  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Useful Resources Section */}
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">Useful Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Information Technology Card */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e1a6c764a?q=80&w=2940&auto=format&fit=crop" 
              alt="Information Technology" 
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">Information Technology</h3>
              <p className="text-gray-600 text-sm">
                Kenya's thriving tech sector, often referred to as "Silicon Savannah", offers robust opportunities in software development, fintech, and innovation.
              </p>
            </div>
          </div>
          {/* Agriculture & Agro-processing Card */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1517316335198-d143acbfb54d?q=80&w=2940&auto=format&fit=crop" 
              alt="Agriculture & Agro-processing" 
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">Agriculture & Agro-processing</h3>
              <p className="text-gray-600 text-sm">
                As the backbone of the economy, agriculture presents vast potential in value addition, sustainable farming, and export-oriented ventures.
              </p>
            </div>
          </div>
          {/* Energy Sector Card */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1518779578985-d86b97bf8e59?q=80&w=2940&auto=format&fit=crop" 
              alt="Energy Sector" 
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">Energy Sector</h3>
              <p className="text-gray-600 text-sm">
                Invest in Kenya's diverse energy landscape, from renewable sources like geothermal and wind to traditional power generation and distribution.
              </p>
            </div>
          </div>
        </div>
        
        {/* Explore Kenya's Regions Section */}
        <div className="bg-gray-100 rounded-lg p-8 md:flex md:items-center">
          {/* Image */}
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1582236872659-19a6b84742a1?q=80&w=2940&auto=format&fit=crop" 
              alt="Sunset over a city" 
              className="w-full rounded-lg object-cover h-64 md:h-96"
            />
          </div>
          {/* Text and Button */}
          <div className="md:w-1/2 md:pl-12 mt-6 md:mt-0">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">Explore Kenya's Regions</h2>
            <p className="text-gray-600 mb-6">
              Dive deep into the unique investment landscapes of Kenya's 47 counties. Discover local opportunities, key demographics, and regional advantages tailored to your interests.
            </p>
            <button className="bg-transparent border border-gray-400 text-gray-800 font-semibold py-2 px-6 rounded-md hover:bg-gray-200 transition-colors">
              Explore more →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KenyaResourcesPage;