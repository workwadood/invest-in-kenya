import React from 'react';

const NewsCard = ({ source, title, description, image, category }) => {
  // A helper function to determine the color for the source tag
  const getSourceColor = (source) => {
    switch (source) {
      case "Standard Media":
        return "bg-blue-500";
      case "The Star":
        return "bg-green-500";
      case "Citizen Digital":
        return "bg-purple-500";
      case "KBC":
        return "bg-orange-500";
      case "People Daily":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <a href="#" className="block group rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out">
      <div className="relative overflow-hidden rounded-t-xl h-48 md:h-56">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-in-out"
        />
        <div className={`absolute top-4 left-4 py-1 px-3 rounded-full text-xs font-semibold text-white ${getSourceColor(source)}`}>
          {source}
        </div>
      </div>
      <div className="bg-white p-6 rounded-b-xl">
      <div className={`absolute top-4 left-4 py-1 px-3 rounded-full text-xs font-semibold text-white ${getSourceColor(source)}`}>
          {source}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    </a>
  );
};

export default NewsCard;