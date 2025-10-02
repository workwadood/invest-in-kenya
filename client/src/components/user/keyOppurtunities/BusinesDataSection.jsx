import React from "react";
import { KeyOppurtunitiesSections } from "../../../utils/Data";
import InfoCard from "../../common/cards/InfoCard";

const BusinessDataSection = ({ selectedRegion }) => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        {KeyOppurtunitiesSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-8">
              {section.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.cards.map((card, cardIndex) => (
                <InfoCard
                  key={cardIndex}
                  title={card.title}
                  description={card.description}
                  link={card.links?.[selectedRegion] || "#"} // region-specific link
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


export default BusinessDataSection;
