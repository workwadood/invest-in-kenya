import React from "react";
import { useNavigate } from "react-router-dom";
import { RegionsCardData, Colors } from "../../../utils/Data";

const Regions = () => {
  const navigate = useNavigate();

  const handleCardClick = (region) => {
    navigate(`/regions/${region.id}`); // 👈 navigate to region detail page
  };

  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {RegionsCardData.map((region) => (
          <div
            key={region.id}
            onClick={() => handleCardClick(region)}
            className="cursor-pointer bg-white rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden"
          >
            <div className="relative">
              <img
                src={region.image}
                alt={region.title}
                className="w-full h-56 object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://placehold.co/600x400/E2E8F0/4A5568?text=Image+Unavailable";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold">{region.title}</h3>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-gray-600 text-sm">{region.description}</p>
              <button
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300"
                style={{
                  backgroundColor: Colors.primary,
                  borderColor: Colors.primary,
                }}
              >
                Discover
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Regions;
