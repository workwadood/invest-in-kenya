import React from "react";
import { categoriesData, Colors } from "../../../utils/Data";

const GovernmentCategories = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <h1 className="text-2xl md:text-4xl text-center font-extrabold text-gray-900 leading-tight mb-12">
          Key Government Service Categories
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categoriesData.map((category, index) => (
            <div key={index} className="rounded-lg bg-gray-100 p-6 shadow-sm">
              <h2 className="text-2xl text-center font-bold text-gray-900 mb-4">
                {category.title}
              </h2>
              <div className="space-y-6">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {/* Use Colors.primary for icon color */}
                      <item.icon
                        className="w-6 h-6 mt-2"
                        style={{ color: Colors.primary }}
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-700">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GovernmentCategories;
