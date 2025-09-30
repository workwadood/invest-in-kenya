import React from "react";
import Card from "../../common/cards/QuickLinkCard"; // Adjust the import path as needed

import { cardData } from "../../../utils/Data";

const KenyaCardsSection = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          Kenya: A Hub of Innovation and Growth
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cardData.map((card, index) => (
            <Card
              key={index}
              title={card.title}
              description={card.description}
              icon={card.icon}
              to={card.to} // 👈 ab har card apne route pe navigate karega
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default KenyaCardsSection;
