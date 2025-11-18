import React from "react";
import { useNavigate } from "react-router-dom";

const RegionCounties = ({ region }) => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-2">
      {region.counties && region.counties.length > 0 && (
        <>
          <h2 className="text-3xl font-semibold mb-6">
            Counties of the {region.title}
          </h2>
          <p className="text-gray-600 mb-12">
            Explore the unique characteristics, opportunities, and cultural
            richness of each county within this dynamic region.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {region.counties.map((county, idx) => (
              <div
                key={idx}
                className="cursor-pointer bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
                onClick={() =>
                  navigate(
                    `/regions/${region.id}/counties/${encodeURIComponent(
                      county.name
                    )}`
                  )
                }
              >
                <img
                  src={county.image}
                  alt={county.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {county.name}
                  </h3>
                  <p className="text-gray-700 text-sm">{county.description}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default RegionCounties;
