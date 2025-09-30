import React from "react";
import { culturalData } from "../../../utils/Data";

const CultureCard = ({ title, description, imageUrl }) => {
  return (
    <div className="flex flex-col h-full rounded-lg overflow-hidden shadow-lg border border-gray-200">
      <img src={imageUrl} alt={title} className="w-full h-60 object-cover" />
      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
            {title}
          </h3>
          <p className="text-gray-700 leading-relaxed text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
};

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
