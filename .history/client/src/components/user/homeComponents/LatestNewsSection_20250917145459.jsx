import React from 'react';

const newsItems = [
  {
    img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    title: 'Economy Shows Resilience Amid Global Challenges',
    description:
      'Despite global economic headwinds, Kenya’s economy demonstrates robust growth in sectors, strategic government policies and private sector investment. Analysts predict continued expansion.',
    date: 'September, 2025',
  },
  {
    img: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=800&q=80',
    title: 'Innovation for Agricultural Output in Rift Valley',
    description:
      'New farming technologies and sustainable practices are significantly enhancing agricultural productivity in Kenya’s Rift Valley region, promising higher yields and food security as well.',
    date: 'August, 2025',
  },
  {
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    title: 'Tech Hub Attracts Major International Investment',
    description:
      'Nairobi’s burgeoning tech scene continues to draw significant foreign direct investment, solidifying its position as East Africa’s leading innovation hub. Startups are scaling rapidly.',
    date: 'September, 2025',
  },
  {
    img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    title: 'Kenya Commits Renewable Energy Expansion by 2030',
    description:
      'The Kenyan government has unveiled ambitious plans to significantly increase its energy capacity by 2030, targeting solar, wind, and geothermal projects to power national development.',
    date: 'September, 2025',
  },
  {
    img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
    title: 'Ease of Doing Business Across Kenyan Countries',
    description:
      'Recent reforms aimed at streamlining regulations and reducing bureaucratic hurdles have led to a notable improvement in the ease of doing business across various Kenyan counties.',
    date: 'August, 2025',
  },
  {
    img: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80',
    title: 'Infrastructure Projects to Boost Regional Trade',
    description:
      'Several large-scale infrastructure projects, including new roads and railway lines, are underway across Kenya, poised to enhance connectivity and stimulate regional trade.',
    date: 'September, 2025',
  },
  {
    img: 'https://images.unsplash.com/photo-1581090700227-844c1979c90f?auto=format&fit=crop&w=800&q=80',
    title: 'Research Institutes Lead Breakthrough in Technology',
    description:
      'Local research institutions are at the forefront of agricultural biotechnology, developing new crop varieties resistant to drought and disease, addressing food security challenges.',
    date: 'July, 2025',
  },
  {
    img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    title: 'Tourism Sector Rebounds Strongly Post-Pandemic',
    description:
      'Kenya’s vibrant tourism sector has experienced a robust recovery, with increased international arrivals and investment in new hospitality ventures, signaling a promising outlook.',
    date: 'August, 2025',
  },
  {
    img: 'https://images.unsplash.com/photo-1504609813447-90f5fe55246c?auto=format&fit=crop&w=800&q=80',
    title: 'Government Boosts Funding for Technical and Vocational Training',
    description:
      'Increased government allocation for Technical and Vocational Education and Training (TVET) aims to equip Kenyan youth with essential skills for fostering economic development.',
    date: 'September, 2025',
  },
];

const LatestNewsSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Latest News</h2>
        <div className="flex items-center space-x-4">
          <select className="border border-gray-300 rounded px-3 py-1 text-gray-600 text-sm cursor-pointer focus:ring-2 focus:ring-blue-400 focus:outline-none">
            <option>All Regions</option>
            <option>East Africa</option>
            <option>West Africa</option>
            <option>Southern Africa</option>
          </select>
          <button className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
            View All News
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {newsItems.map(({ img, title, description, date }, idx) => (
          <div
            key={idx}
            className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 bg-white"
          >
            <img src={img} alt={title} className="w-full h-48 object-cover" />
            <div className="p-5">
              <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-600 text-sm mb-4">{description}</p>
              <div className="flex justify-between items-center border-t border-gray-200 pt-3 text-xs text-gray-500">
                <span>{date}</span>
                <button className="inline-flex items-center text-sm font-semibold text-gray-900 hover:text-blue-600 focus:outline-none">
                  Read more
                  <svg
                    className="ml-1 w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LatestNewsSection;
