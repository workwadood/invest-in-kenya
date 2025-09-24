import React from 'react';
import { GeneratednewsItems, Colors } from "../../../utils/Data";

const NewsCard = ({ item }) => {
  // Helper to generate lighter bg
  const getLightColor = (hex, opacity = 0.15) => {
    // Convert hex (#rrggbb) → rgba(r,g,b,opacity)
    const bigint = parseInt(hex.slice(1), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };

  return (
    <a
      href={item.link || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-white rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300"
    >
      <img
        className="w-full h-48 object-cover rounded-t-xl"
        src={item.image}
        alt={item.title}
      />
      <div className="p-4">
        <div className="flex items-center">
          <span
            className="text-xs font-semibold px-2 py-1 rounded-full"
            style={{
              backgroundColor: getLightColor(Colors.primary, 0.15),
              color: Colors.primary,
            }}
          >
            {item.category}
          </span>
        </div>
        <h3 className="mt-3 text-lg font-bold text-gray-900">{item.title}</h3>
        <p className="mt-2 text-sm text-gray-500">{item.description}</p>
        <div
          className="mt-4 inline-flex items-center text-sm font-semibold transition-colors duration-200"
          style={{ color: Colors.primary }}
        >
          Read more
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="ml-1 w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: Colors.primary }}
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </a>
  );
};

const UserGeneratedNews = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 mb-10">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
          User-Generated News
        </h2>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {GeneratednewsItems.map((item, index) => (
            <NewsCard key={index} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserGeneratedNews;
