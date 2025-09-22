import React from "react";
import { newsItems, Colors } from "../../../utils/Data";
import { useNavigate } from "react-router-dom";

const LatestNewsSection = () => {
  const navigate = useNavigate();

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
            className={`
    bg-[${Colors.primary}] text-white text-sm font-semibold px-4 py-2 rounded
    hover:bg-[#377fc0]  /* optional: slightly darker for hover */
    focus:outline-none focus:ring-2 focus:ring-[${Colors.primary}]
  `}
          >
            View All News
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {newsItems.map(({ img, title, description, date }, idx) => (
          <div
            key={idx}
            className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:scale-105 transition-transform duration-300 bg-white"
          >
            <img
              src={img || "/placeholder.png"}
              alt={title}
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-600 text-sm mb-4">{description}</p>
              <div className="flex justify-between items-center border-t border-gray-200 pt-3 text-xs text-gray-500">
                <span>{date}</span>
                <button
                  onClick={() => navigate(`/news/${idx}`)}
                  className="inline-flex items-center text-sm font-semibold text-gray-900 hover:text-blue-600 focus:outline-none"
                >
                  Read more
                  <svg
                    className="ml-1 w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    ></path>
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
