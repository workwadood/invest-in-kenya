import React, { useState } from "react";
import OpportunityCard from "../../cards/user/OpportunityCard";
import {
  opportunitiesData,
  categories,
  Colors,
  regions,
} from "../../../utils/Data";
import { Link } from "react-router-dom";

const WhyKenyaSection = () => {
  const [activeCategory, setActiveCategory] = useState("Farming");
  const [selectedRegion, setSelectedRegion] = useState("All Regions");

  const filteredOpportunities = opportunitiesData.filter((opportunity) => {
    const matchesCategory =
      activeCategory === null || opportunity.category === activeCategory;
    const matchesRegion =
      selectedRegion === "All Regions" || opportunity.region === selectedRegion;
    return matchesCategory && matchesRegion;
  });

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-12 py-3">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Kenya
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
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
                className={`flex-shrink-0 py-2 px-6 rounded-full text-sm font-medium transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[${
                  Colors.primary
                }] ${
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

        {/* 🔹 Dropdown */}
        <div className="flex justify-center mb-12">
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className={`w-full max-w-xs py-3 px-4 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-[${Colors.primary}]`}
          >
            {regions.map((region, index) => (
              <option key={index} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>

        {/* 🔹 Opportunities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          {filteredOpportunities.map((opportunity) => (
            <OpportunityCard key={opportunity.id} {...opportunity} />
          ))}
        </div>

        {/* 🔹 Explore More Button */}
        <div className="flex justify-center">
          <Link to="/regions">
            <button
              className="text-white py-3 px-8 rounded-lg font-semibold transition-colors hover:opacity-90"
              style={{ backgroundColor: Colors.primary }}
            >
              Explore more
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyKenyaSection;
