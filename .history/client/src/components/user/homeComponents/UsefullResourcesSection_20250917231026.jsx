import React from "react";
import { resourceCards } from "../../../utils/Data";
import ResourceCard from "../../common/ResourceCard";

const KenyaResourcesPage = () => {
  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Useful Resources Section */}
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">Useful Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {resourceCards.map((card, index) => (
            <ResourceCard key={index} {...card} />
          ))}
        </div>

        {/* Explore Kenya's Regions Section */}
        <div className="bg-gray-100 rounded-lg p-8 md:flex md:items-center">
          {/* Image */}
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1582236872659-19a6b84742a1?q=80&w=2940&auto=format&fit=crop"
              alt="Sunset over a city"
              className="w-full rounded-lg object-cover h-64 md:h-96"
            />
          </div>
          {/* Text and Button */}
          <div className="md:w-1/2 md:pl-12 mt-6 md:mt-0">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              Explore Kenya's Regions
            </h2>
            <p className="text-gray-600 mb-6">
              Dive deep into the unique investment landscapes of Kenya's 47 counties. Discover local opportunities, key demographics, and regional advantages tailored to your interests.
            </p>
            <button className="bg-transparent border border-gray-400 text-gray-800 font-semibold py-2 px-6 rounded-md hover:bg-gray-200 transition-colors">
              Explore more →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KenyaResourcesPage;
