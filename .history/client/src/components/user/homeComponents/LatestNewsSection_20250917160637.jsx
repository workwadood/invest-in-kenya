import React from "react";
import { newsItems, Colors } from "../../../utils/Data";
import NewsCard from "../../common/NewsCard"; // import the new component

const LatestNewsSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-2 py-3">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
        <h2 className="text-2xl font-bold text-gray-900">Latest News</h2>
        <div className="flex items-center space-x-4">
          <select className="border border-gray-300 rounded px-3 py-1 text-gray-600 text-sm cursor-pointer focus:ring-2 focus:ring-blue-400 focus:outline-none">
            <option>All Regions</option>
            <option>Northern Region</option>
            <option>Nairobi Region</option>
            <option>Rift Valley Region</option>
            <option>Lake Region</option>
            <option>Mountain Region</option>
            <option>Coast Region</option>
          </select>
          <button
            style={{ backgroundColor: Colors.primary }}
            className="text-white text-sm font-semibold px-4 py-2 rounded focus:outline-none focus:ring-2"
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#377fc0")
            } // darker hover
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = Colors.primary)
            }
          >
            View All News
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {newsItems.map((item, idx) => (
          <NewsCard key={idx} {...item} idx={idx} />
        ))}
      </div>
    </div>
  );
};

export default LatestNewsSection;
