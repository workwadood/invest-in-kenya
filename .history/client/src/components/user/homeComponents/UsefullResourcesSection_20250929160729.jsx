import React from "react";
import { resourceCards, Colors } from "../../../utils/Data";
import ResourceCard from "../../common/cards/ResourceCard";
import { Link } from "react-router-dom";


const UsefullResourceSection = () => {
  // Separate first three cards and the last "Explore" section
  const mainResources = resourceCards.slice(0, 3);
  const exploreSection = resourceCards[3];

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 mb-10">
      <div className="max-w-7xl mx-auto">
        {/* Useful Resources Section */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:text-left">
          Useful Resources
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {mainResources.map((card, index) => (
            <ResourceCard key={index} {...card} />
          ))}
        </div>

        {/* Explore Kenya's Regions Section */}
        <div className="bg-gray-100 rounded-lg p-8 md:flex md:items-center">
          {/* Image */}
          <div className="md:w-1/2">
            <img
              src={exploreSection.image}
              alt={exploreSection.title}
              className="w-full rounded-lg object-cover h-64 md:h-96"
            />
          </div>
          {/* Text and Button */}
          <div className="md:w-1/2 md:pl-12 mt-6 md:mt-0">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              {exploreSection.title}
            </h2>
            <p className="text-gray-600 mb-6">{exploreSection.description}</p>
            <Link to="/your-route">
              <button
                style={{ backgroundColor: Colors.primary }}
                className="border border-gray-400 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700 transition-colors"
              >
                Explore More
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsefullResourceSection;
