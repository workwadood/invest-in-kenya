import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "../../common/cards/QuickLinkCard";
import { quickLinksCards } from "../../../utils/Data";

const QuickLinksSection = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-1 py-3">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center sm:text-left">
        Quick Links
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {quickLinksCards.map((card, index) => (
          <Card
            key={index}
            {...card}
            onClick={() => navigate(card.path)}
          />
        ))}
      </div>
    </div>
  );
};

export default QuickLinksSection;
