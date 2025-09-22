import React, { useState } from 'react';
import OpportunityCard from '../../common/cards/OpportunityCard'; 
import {opportunitiesData ,categories} from "../../../utils/Data"

// Data for all opportunities
const opportunitiesData = [
  {
    category: 'Farming',
    title: 'Smart Agriculture Tech Park',
    county: 'Uasin Gishu',
    description: 'Investment in an innovation hub for agri-tech startups focusing on precision farming and sustainable practices.',
    image: 'https://images.unsplash.com/photo-1549419161-07085c889f41?q=80&w=2070&auto=format&fit=crop',
  },
  {
    category: 'Farming',
    title: 'Horticulture Export Processing Zone',
    county: 'Naruku',
    description: 'Developing advanced facilities for processing and packaging horticultural products for international markets.',
    image: 'https://images.unsplash.com/photo-1623868212622-4a49c9053874?q=80&w=2070&auto=format&fit=crop',
  },
  {
    category: 'Farming',
    title: 'Smart Agriculture Tech Park',
    county: 'Uasin Gishu',
    description: 'Investment in an innovation hub for agri-tech startups focusing on precision farming and sustainable practices.',
    image: 'https://images.unsplash.com/photo-1528629297340-d13134149ba5?q=80&w=2070&auto=format&fit=crop',
  },
  {
    category: 'Farming',
    title: 'Smart Agriculture Tech Park',
    county: 'Uasin Gishu',
    description: 'Investment in an innovation hub for agri-tech startups focusing on precision farming and sustainable practices.',
    image: 'https://images.unsplash.com/photo-1549419161-07085c889f41?q=80&w=2070&auto=format&fit=crop',
  },
  {
    category: 'Farming',
    title: 'Horticulture Export Processing Zone',
    county: 'Naruku',
    description: 'Developing advanced facilities for processing and packaging horticultural products for international markets.',
    image: 'https://images.unsplash.com/photo-1623868212622-4a49c9053874?q=80&w=2070&auto=format&fit=crop',
  },
  {
    category: 'Farming',
    title: 'Smart Agriculture Tech Park',
    county: 'Uasin Gishu',
    description: 'Investment in an innovation hub for agri-tech startups focusing on precision farming and sustainable practices.',
    image: 'https://images.unsplash.com/photo-1528629297340-d13134149ba5?q=80&w=2070&auto=format&fit=crop',
  },
];

const categories = [
  "Health", "Education", "Immigration", "Farming", "County Government and Services", "Sports",
  "Industry", "Real Estate", "Finance", "Travel", "Technology", "Science", "Wild Life",
  "Entertainment and Art"
];

const WhyKenyaSection = () => {
  const [activeCategory, setActiveCategory] = useState("Farming");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredOpportunities = opportunitiesData.filter(opportunity => {
    const matchesCategory = activeCategory === null || opportunity.category === activeCategory;
    const matchesSearch = opportunity.county.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Kenya</h2>
          <p className="text-lg text-gray-600">
            At the crossroads of innovation and ambition, Kenya shines as a nation on the rise.
            Join the journey where potential becomes achievement.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`py-2 px-6 rounded-full text-sm font-medium transition-colors duration-200 ease-in-out
                ${activeCategory === category
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }
              `}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="flex justify-center mb-12">
          <input
            type="text"
            placeholder="Search County"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full max-w-xl py-3 px-6 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Opportunities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredOpportunities.map((opportunity, index) => (
            <OpportunityCard key={index} {...opportunity} />
          ))}
        </div>

        {/* "Explore more" button */}
        <div className="flex justify-center">
          <button className="bg-blue-600 text-white py-3 px-8 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            Explore more
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyKenyaSection;