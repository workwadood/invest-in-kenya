import React, { useState } from "react";
import NewsCard from "./../../common/cards/LatestNewsCard"; // Adjust the import path as needed
import { newsData, Colors } from "../../../utils/Data";

const LatestInvestmentNewsSection = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filterButtons = [
    "All",
    "Standard Media",
    "The Star",
    "Citizen Digital",
    "KBC",
    "People Daily",
  ];

  const filteredNews =
    activeFilter === "All"
      ? newsData
      : newsData.filter((news) => news.category === activeFilter);

  return (
    <section className="bg-white ">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 ">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
          Latest Investment News
        </h2>

        {/* 🔹 Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <div className="flex overflow-x-auto whitespace-nowrap py-2 px-4 sm:px-0">
            {filterButtons.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`flex-shrink-0 py-2 px-6 rounded-full text-sm font-medium transition-colors duration-200 ease-in-out ${
                  activeFilter === filter
                    ? "text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
                style={
                  activeFilter === filter
                    ? { backgroundColor: Colors.primary }
                    : {}
                }
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* 🔹 News Cards Grid */}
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
