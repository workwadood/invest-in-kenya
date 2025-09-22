import React from 'react';
import { Colors } from "../../../utils/Data";

const NewsCard = ({ source, title, description, image, category }) => {
  return (
    <a 
      href="#" 
      className="block group rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out
      bg-gray-50 border border-green-200 overflow-hidden"
    >
      <div className="relative overflow-hidden rounded-t-xl h-48 md:h-56">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-in-out"
        />
      </div>
      <div className="p-6">
        {/* ✅ Always use Colors.primary */}
        <div
          className="inline-block py-1 px-3 rounded-full text-xs font-semibold text-white mb-4"
          style={{ backgroundColor: Colors.primary }}
        >
          {source}
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    </a>
  );
};

export default NewsCard;
