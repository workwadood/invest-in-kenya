import React from 'react';

const categories = ["Counties", "Health", "Business", "Education", "Agriculture", "Technology", "Tourism", "Economy"];

const Header = ({ activeCategory, setActiveCategory }) => (
  <header className="py-4 bg-white border-b border-gray-200">
    <div className="flex justify-center overflow-x-auto whitespace-nowrap px-4 sm:px-0">
      {categories.map(category => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`flex-shrink-0 py-2 px-4 mx-1 rounded-full text-sm font-medium transition-colors duration-200 ease-in-out
            ${activeCategory === category
              ? "text-blue-600 font-bold border-b-2 border-blue-600"
              : "text-gray-700 hover:text-gray-900"
            }
          `}
        >
          {category}
        </button>
      ))}
    </div>
  </header>
);

export default Header;