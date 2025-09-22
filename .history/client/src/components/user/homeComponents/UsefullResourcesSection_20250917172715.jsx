import React from 'react';

// Data for the useful resources cards. You can move this to a separate data.js file
// and import it as needed.
const usefulResources = [
  {
    title: 'Information Technology',
    description: "Kenya's thriving tech sector, often referred to as 'Silicon Savannah', offers robust opportunities in software development, fintech, and innovation.",
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Agriculture & Agro-processing',
    description: 'As the backbone of the economy, agriculture presents vast potential in value addition, sustainable farming, and export-oriented ventures.',
    image: 'https://images.unsplash.com/photo-1621213233866-e3d646d5c56c?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Energy Sector',
    description: 'Invest in Kenya’s diverse energy landscape, from renewable sources like geothermal and solar to traditional power generation and distribution.',
    image: 'https://images.unsplash.com/photo-1542385100-349079a0b12c?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
];

// In a real app, this would be imported from a data.js file.
// For this example, we'll define a variable.
const primaryColor = 'blue-600'; // Example: `blue-600`, but it can be any Tailwind color.

function App() {
  return (
    <div className="font-sans bg-gray-50 p-4 sm:p-6 lg:p-10">
      
      {/* Useful Resources Section */}
      <section className="mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Useful Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {usefulResources.map((resource, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <img src={resource.image} alt={resource.title} className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{resource.title}</h3>
                <p className="text-gray-600 text-sm">{resource.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Explore Kenya's Regions Section */}
      <section className="bg-white rounded-xl shadow-md p-4 sm:p-6 lg:p-8 flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
        <div className="w-full md:w-1/2 rounded-xl overflow-hidden shadow-lg">
          <img src="https://images.unsplash.com/photo-1558280631-f525046efcf4?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Sunset over a city skyline" className="w-full h-full object-cover rounded-xl" />
        </div>
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Explore Kenya's Regions</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Dive deep into the unique investment landscapes of Kenya's 47 counties. Discover local opportunities, key demographics, and regional advantages tailored to your interests.
          </p>
          <a href="#" className={`inline-block px-6 py-3 text-white font-medium rounded-lg transition-transform duration-300 hover:scale-105 bg-${primaryColor}`}>
            Explore more →
          </a>
        </div>
      </section>

    </div>
  );
}

export default App;