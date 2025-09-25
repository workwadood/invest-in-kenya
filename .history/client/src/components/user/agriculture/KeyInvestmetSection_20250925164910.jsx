import React from 'react';

const highlights = [
  {
    category: "Market Size",
    value: "$15 Billion+",
    description: "Estimated annual value of agricultural production."
  },
  {
    category: "Growth Rate",
    value: "4.5%",
    description: "Projected 5.3% GDP growth in 2024."
  },
  {
    category: "Key Exports",
    value: "Tea ,Coffee",
    description: "Dominant agricultural exports from Kenya"
  },
  {
    category: "Land Under Cultivation",
    value: "8 M Acers",
    description: "Arable Land available for farming activities"
  },
];

const HighlightCard = ({ category, value, description }) => {
  return (
    <div className="bg-white rounded-lg p-6 border border-gray-300 hover:border-green-500 transition-colors duration-200 ease-in-out flex flex-col items-center text-center">
      <h3 className="text-sm font-semibold text-gray-700 mb-2">{category}</h3>
      <p className="text-3xl font-bold text-gray-900 mb-2">{value}</p>
      <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
    </div>
  );
};

const KeyInvestmetSection = () => {
  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-4xl mb-6">
          Explore the rich potential of Nakuru County's diverse agricultural landscape, offering lucrative opportunities in high-value crops, dairy farming, and sustainable agri-business ventures.
        </p>
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">
          Key Investmet Highlights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, index) => (
            <HighlightCard
              key={index}
              category={item.category}
              value={item.value}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default KeyInvestmetSection;