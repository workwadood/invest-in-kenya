import React from "react";
import { Link } from "react-router-dom";

const RegionCounties = ({ region }) => {
  return (
    <div>
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-2 ">
        {/* Counties Section */}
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
                <Link
                  key={idx}
                  to={`/regions/${region.id}/counties/${county.name}`}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition block"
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
                    <p className="text-gray-700 text-sm">
                      {county.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Details Section (re-using region data) */}
      {region && (
        <div className="max-w-7xl mx-auto space-y-12 mb-16 px-4 sm:px-6 lg:px-2">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">{region.longTitle}</h3>
              <p className="text-gray-700">{region.descriptionLong}</p>
            </div>
            <img
              src={region.image}
              alt={region.title}
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default RegionCounties;
