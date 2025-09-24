import React from 'react';

const sectorData = [
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=Health+%26+Wellness',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-blue-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
      </svg>
    ),
    title: 'Health & Wellness',
    description: 'Increasing need for modern healthcare facilities, pharmaceutical distribution, and wellness services.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=Food+%26+Agriculture',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-green-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545a2.25 2.25 0 0 0-4.48-.029l-.666.082a2.25 2.25 0 0 1-2.062-2.126l.117-.917c.07-.597-.47-1.115-1.077-1.045L4.5 5.5a2.25 2.25 0 0 0-.029 4.48l.082.666a2.25 2.25 0 0 1-2.126 2.062l-.917.117c-.597.07-1.115-.47-1.045-1.077L.75 16.5A2.25 2.25 0 0 0 2.946 21H8.25Z" />
      </svg>
    ),
    title: 'Food & Agriculture',
    description: 'Rich agricultural land, offering diverse opportunities in farming, processing, and value addition.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=Cleantech+%26+Greentech',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-cyan-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l6.75-6.75-6.75-6.75m11.25 6.75L12 13.5l6.75-6.75-6.75-6.75m0 11.25L12 21.75l6.75-6.75-6.75-6.75" />
      </svg>
    ),
    title: 'Cleantech & Greentech',
    description: 'Growing demand for sustainable solutions including solar energy, waste management, and technologies.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=Defence+%26+Security',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-gray-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25a.75.75 0 0 0-.75.75v16.5a.75.75 0 0 0 1.5 0V3a.75.75 0 0 0-.75-.75Z" />
      </svg>
    ),
    title: 'Defence & Security',
    description: 'Strategic importance in the region, including opportunities for new technology, training, and equipment.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=E-commerce+%26+Retail',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-orange-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 0 9-9c0-5.5-4.03-10-9-10S3 6.5 3 12a9 9 0 0 0 9 9Z" />
      </svg>
    ),
    title: 'E-commerce & Retail',
    description: 'A burgeoning online market, ripe for expansion in digital retail, logistics, and consumer goods.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=Business+Services',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-blue-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 0 9-9c0-5.5-4.03-10-9-10S3 6.5 3 12a9 9 0 0 0 9 9Z" />
      </svg>
    ),
    title: 'Business Services',
    description: 'High demand for professional services including accounting, finance, legal, and human resources.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=IT+%26+Digital+Services',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-purple-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25c-5.5 0-9.75 4.5-9.75 9.75s4.25 9.75 9.75 9.75 9.75-4.5 9.75-9.75S17.5 2.25 12 2.25Z" />
      </svg>
    ),
    title: 'IT & Digital Services',
    description: 'A rapidly expanding tech ecosystem, ideal for software development, fintech, and digital innovation.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=Logistics+%26+Transport',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-teal-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 0 9-9c0-5.5-4.03-10-9-10S3 6.5 3 12a9 9 0 0 0 9 9Z" />
      </svg>
    ),
    title: 'Logistics & Transport',
    description: 'Kenya’s position as a regional hub offers extensive opportunities in supply chain logistics, and infrastructure.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=Energy+Sector',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-yellow-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 0 9-9c0-5.5-4.03-10-9-10S3 6.5 3 12a9 9 0 0 0 9 9Z" />
      </svg>
    ),
    title: 'Energy Sector',
    description: 'Significant potential in renewable energy, oil & gas exploration, and energy infrastructure.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=Industrial+Growth',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-red-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 0 9-9c0-5.5-4.03-10-9-10S3 6.5 3 12a9 9 0 0 0 9 9Z" />
      </svg>
    ),
    title: 'Industrial Growth',
    description: 'Expanding manufacturing base, promoting local production and export-oriented industries.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=Engineering+%26+Construction',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-indigo-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 0 9-9c0-5.5-4.03-10-9-10S3 6.5 3 12a9 9 0 0 0 9 9Z" />
      </svg>
    ),
    title: 'Engineering & Construction',
    description: 'Demand for new infrastructure, creating demand for civil engineering, construction and materials.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=Smart+Cities',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-lime-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 0 9-9c0-5.5-4.03-10-9-10S3 6.5 3 12a9 9 0 0 0 9 9Z" />
      </svg>
    ),
    title: 'Smart Cities',
    description: 'Development of urban centers with integrated technology for efficiency, sustainability, and quality of life.',
  },
];

const SectorCard = ({ item }) => (
  <div className="bg-white rounded-lg shadow-md border border-gray-200">
    <div className="relative">
      <img className="w-full h-40 object-cover rounded-t-lg" src={item.image} alt={item.title} />
      <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black opacity-30 rounded-t-lg"></div>
    </div>
    <div className="p-6">
      <div className="flex items-center space-x-2 text-gray-700">
        <span className="text-gray-600">{item.icon}</span>
        <h3 className="text-lg font-bold">{item.title}</h3>
      </div>
      <p className="mt-2 text-sm text-gray-500 leading-relaxed">{item.description}</p>
      <a href="#" className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-semibold transition-colors duration-200">
        Learn more
        <svg xmlns="http://www.w3.org/2000/svg" className="ml-1 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
            Discover the vibrant sectors driving economic growth <br className="hidden md:block" /> across Kenya's diverse counties.
          </h1>
          <div className="mt-8 relative inline-block text-left w-full max-w-xs">
            <button className="inline-flex justify-between w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none">
              All Regions
              <svg className="-mr-1 ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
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