import React from "react";
import { KeyOppurtunitiesSections } from "../../../utils/Data";

// Reusable Card Component
const InfoCard = ({ title, description, link }) => {
  return (
    <div className="rounded-lg shadow-md border border-green-400 p-6 flex flex-col items-start space-y-4">
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      <a
        href={link}
        className="text-blue-500 hover:underline text-sm font-medium"
      >
        Read More &rarr;
      </a>
    </div>
  );
};

const BusinessDataSection = () => {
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
                  link={card.link}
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
