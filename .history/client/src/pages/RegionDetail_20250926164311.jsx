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
      <HeroSection
        title={region.title}
        subtitle="Navigate Kenya’s business landscape with ease. Our comprehensive government services are designed to streamline your investment journey, ensuring efficiency, transparency, and support at every step."
      />

      {/* Counties Section */}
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

      {/* WOWLA Section */}
      <div className="bg-gray-100 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">WOWLA</h2>
          <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
            WOWLA is your gateway to discovering opportunities, culture, and
            community within the {region.title}. From economic growth to local
            traditions, WOWLA empowers you to explore more and connect deeper
            with the heart of the region.
          </p>
          <button className="px-6 py-3 rounded-lg text-white font-semibold bg-blue-600 hover:bg-blue-700 transition">
            Learn More
          </button>
        </div>
      </div>
    </>
  );
};

export default RegionDetail;
