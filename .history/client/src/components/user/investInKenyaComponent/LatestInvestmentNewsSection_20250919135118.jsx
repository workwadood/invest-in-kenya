import React, { useState } from 'react';
import NewsCard from '././../../common/cards/LatestNewsCard'; // Adjust the import path as needed

// A simple data set for the news articles
const newsData = [
  {
    source: "Standard Media",
    title: "Kenya's Economy Shows Resilience Amidst Global Challenges",
    description: "New reports indicate a robust performance in key sectors, attracting significant foreign direct investment. The Central Bank of Kenya forecasts continued growth into the next fiscal year.",
    image: "https://images.unsplash.com/photo-1542810634-71277d35dc49?q=80&w=2070&auto=format&fit=crop",
    category: "Standard Media"
  },
  {
    source: "The Star",
    title: "Technology Sector Boom: Startups Secure Record Funding",
    description: "Kenyan tech startups have achieved unprecedented funding rounds, driven by innovations in fintech, agri-tech, and e-commerce. Government support programs are playing a crucial role.",
    image: "https://images.unsplash.com/photo-1520607162513-77075950aaa3?q=80&w=2069&auto=format&fit=crop",
    category: "The Star"
  },
  {
    source: "Citizen Digital",
    title: "Tourism Sector Rebounds Strongly Post-Pandemic",
    description: "Visitor numbers have surged, with national parks and coastal resorts reporting near-full capacities. Strategic marketing campaigns and the improved infrastructure are key drivers.",
    image: "https://images.unsplash.com/photo-1627918546597-d8c7c936052f?q=80&w=2070&auto=format&fit=crop",
    category: "Citizen Digital"
  },
  {
    source: "People Daily",
    title: "Agricultural Exports Hit New Highs, Boosting Rural Economies",
    description: "Kenya's agricultural exports, particularly tea, coffee, and horticultural products, have seen record volumes and prices, bringing prosperity to farming communities and attracting agri-business investments.",
    image: "https://images.unsplash.com/photo-1623868212622-4a49c9053874?q=80&w=2070&auto=format&fit=crop",
    category: "People Daily"
  },
  {
    source: "KBC",
    title: "Infrastructure Projects Accelerate Across the Country",
    description: "Major road, rail, and port expansion projects are progressing ahead of schedule, enhancing connectivity and reducing logistical costs for businesses. This is creating new investment corridors.",
    image: "https://images.unsplash.com/photo-1549419161-07085c889f41?q=80&w=2070&auto=format&fit=crop",
    category: "KBC"
  },
  {
    source: "Standard Media",
    title: "Renewable Energy Investments Position Kenya as a Green Leader",
    description: "With abundant geothermal, solar, and wind resources, Kenya is rapidly expanding its renewable energy capacity, making it an attractive destination for green investments and sustainable development projects.",
    image: "https://images.unsplash.com/photo-1528629297340-d13134149ba5?q=80&w=2070&auto=format&fit=crop",
    category: "Standard Media"
  },
];

const LatestInvestmentNewsSection = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filterButtons = ["All", "Standard Media", "The Star", "Citizen Digital", "KBC", "People Daily"];

  const filteredNews = activeFilter === "All"
    ? newsData
    : newsData.filter(news => news.category === activeFilter);

  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Latest Investment News
        </h2>
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {filterButtons.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`py-2 px-6 rounded-full text-sm font-medium transition-colors duration-200 ease-in-out ${
                activeFilter === filter
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((news, index) => (
            <NewsCard key={index} {...news} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestInvestmentNewsSection;