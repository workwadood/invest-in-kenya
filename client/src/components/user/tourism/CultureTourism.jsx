import React from "react";
import { culturalData } from "../../../utils/Data";
import CultureCard from "../../cards/user/CultureCard";
const CultureTourism = () => {
  const groupedData = culturalData.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        {Object.entries(groupedData).map(([category, items], index) => (
          <div key={index} className="mb-12">
            <p className="text-gray-700 text-lg md:text-xl text-center mb-12 px-50">
              {category}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {items.map((item, itemIndex) => (
                <CultureCard
                  key={itemIndex}
                  title={item.title}
                  description={item.description}
                  imageUrl={item.imageUrl}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CultureTourism;
