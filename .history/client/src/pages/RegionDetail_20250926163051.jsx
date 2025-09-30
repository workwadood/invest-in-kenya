import React from "react";
import { useParams } from "react-router-dom";
import { RegionsCardData } from "../utils/Data";
import HeroSection from "../components/common/HeroSection";

const RegionDetail = () => {
  const { id } = useParams();
  const region = RegionsCardData.find((r) => r.id === id);

  if (!region) {
    return <div className="p-8 text-center text-red-600">Region not found</div>;
  }

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title={region.title}
        subtitle="Navigate Kenya’s business landscape with ease. Our comprehensive government services are designed to streamline your investment journey, ensuring efficiency, transparency, and support at every step."
      />

      {/* Info Section */}
      <div>
        <h1 className="text-3xl font-bold mb-4">{region.title}</h1>
        <p className="text-lg text-gray-700 mb-8">{region.description}</p>
      </div>

      {/* Counties Section */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        {region.counties && region.counties.length > 0 && (
          <>
            <h2 className="text-2xl font-semibold mb-6">
              Counties of the {region.title}
            </h2>
            <p className="text-gray-600 mb-8">
              Explore the unique characteristics, opportunities, and cultural
              richness of each county within this dynamic region.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {region.counties.map((county, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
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
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default RegionDetail;
