import React, { useState } from "react";
import OpportunityCard from "../../common/cards/OpportunityCard";
import { opportunitiesData, categories, Colors, regions } from "../../../utils/Data";

const WhyKenyaSection = () => {
  const [activeCategory, setActiveCategory] = useState("Farming");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All Regions");

  const filteredOpportunities = opportunitiesData.filter((opportunity) => {
    const matchesCategory =
      activeCategory === null || opportunity.category === activeCategory;

    const matchesSearch = opportunity.county
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesRegion =
      selectedRegion === "All Regions" || opportunity.region === selectedRegion;

    return matchesCategory && matchesSearch && matchesRegion;
  });

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Why Kenya
          </h2>
          <p className="text-lg text-gray-600">
            At the crossroads of innovation and ambition, Kenya shines as a
            nation on the rise. Join the journey where potential becomes
            achievement.
          </p>
        </div>

        {/* 🔹 Filter Buttons */}
        <div className="mb-8">
          <div className="flex gap-2 overflow-x-auto md:overflow-visible md:flex-wrap justify-start md:justify-center px-2 md:px-0 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex-shrink-0 py-2 px-6 rounded-full text-sm font-medium transition-colors duration-200 ease-in-out ${
                  activeCategory === category
                    ? "text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
                style={
                  activeCategory === category
                    ? { backgroundColor: Colors.primary }
                    : {}
                }
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* 🔹 Search + Dropdown */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12">
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search County"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full max-w-md py-3 px-6 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-blue-500"
          />

          {/* Dropdown */}
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="w-full max-w-xs py-3 px-4 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-blue-500"
          >
            {regions.map((region, index) => (
              <option key={index} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>

        {/* Opportunities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredOpportunities.map((opportunity, index) => (
            <OpportunityCard key={index} {...opportunity} />
          ))}
        </div>

        {/* "Explore more" button */}
        <div className="flex justify-center">
          <button
            className="text-white py-3 px-8 rounded-lg font-semibold transition-colors"
            style={{ backgroundColor: Colors.primary }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#2563eb")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = Colors.primary)
            }
          >
            Explore more
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyKenyaSection;
