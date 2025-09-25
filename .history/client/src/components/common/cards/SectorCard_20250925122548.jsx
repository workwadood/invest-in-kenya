// src/components/Sectors/SectorCard.jsx
import React from "react";
import { Colors } from "../../../utils/Data";
import { Link } from "react-router-dom";

const SectorCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <Link to={`/sectors/${item.title.replace(/\s+/g, "-").toLowerCase()}`}>
      <div className="bg-white rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300 cursor-pointer flex flex-col h-full">
        {/* Image with overlay */}
        <div className="relative">
          <img
            className="w-full h-40 object-cover rounded-t-lg"
            src={item.image}
            alt={item.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-t-lg"></div>
        </div>

        {/* Card content */}
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-center space-x-2 text-gray-700">
            <Icon className={`w-6 h-6 ${item.color}`} />
            <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
          </div>
          <p className="mt-2 text-sm text-gray-600 leading-relaxed flex-grow">
            {item.description}
          </p>

          <span
            style={{ color: Colors.primary }}
            className="mt-4 inline-flex items-center text-sm font-semibold transition-colors duration-200"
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
          </span>
        </div>
      </div>
    </Link>
  );
};

export default SectorCard;
