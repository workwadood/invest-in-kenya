import React from "react";
import { Link } from "react-router-dom";
import { quickLinksCards } from "../../../utils/Data";

const QuickLinksSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 mb-10">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:text-left">
        Quick Links
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {quickLinksCards.map((card, index) => (
          <Link
            key={index}
            to={card.path}
            className="block p-6 bg-white rounded-xl shadow hover:shadow-lg transition duration-200"
          >
            <div className="flex items-center space-x-4">
              <div className="text-3xl text-indigo-600">{card.icon}</div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-500">{card.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickLinksSection;
