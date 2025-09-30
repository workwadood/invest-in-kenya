// QuickLinksSection.jsx
import React from "react";
import Card from "../../common/cards/QuickLinkCard";
import { quickLinksCards } from "../../../utils/Data";

const QuickLinksSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 mb-10">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:text-left">
        Quick Links
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {quickLinksCards.map((card, index) => (
          <Card
            key={index}
            title={card.title}
            description={card.description}
            icon={card.icon}  // make sure these are React icons
            to={card.path}    // Link target
          />
        ))}
      </div>
    </div>
  );
};

export default QuickLinksSection;
