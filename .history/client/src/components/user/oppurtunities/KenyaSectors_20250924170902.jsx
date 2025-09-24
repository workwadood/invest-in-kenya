import React from 'react';

const sectorData = [
  // same data as you already added
];

const SectorCard = ({ item }) => (
  <div className="bg-white rounded-lg shadow-md border border-gray-200">
    <div className="relative">
      <img
        className="w-full h-40 object-cover rounded-t-lg"
        src={item.image}
        alt={item.title}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black opacity-30 rounded-t-lg"></div>
    </div>
    <div className="p-6">
      <div className="flex items-center space-x-2 text-gray-700">
        <span className="text-gray-600">{item.icon}</span>
        <h3 className="text-lg font-bold">{item.title}</h3>
      </div>
      <p className="mt-2 text-sm text-gray-500 leading-relaxed">
        {item.description}
      </p>
      <a
        href="#"
        className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-semibold transition-colors duration-200"
      >
        Learn more
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="ml-1 w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>
    </div>
  </div>
);

const KenyaSectors = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans antialiased">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
            Discover the vibrant sectors driving economic growth{" "}
            <br className="hidden md:block" /> across Kenya's diverse counties.
          </h1>
          <div className="mt-8 relative inline-block text-left w-full max-w-xs">
            <button className="inline-flex justify-between w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none">
              All Regions
              <svg
                className="-mr-1 ml-2 h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sectorData.map((item, index) => (
            <SectorCard key={index} item={item} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg shadow-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75 transition-colors duration-200">
            Explore Key Opportunities
          </button>
        </div>
      </div>
    </div>
  );
};

export default KenyaSectors;
