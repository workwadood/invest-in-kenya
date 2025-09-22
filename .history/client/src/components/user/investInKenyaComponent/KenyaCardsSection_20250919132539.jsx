import React from 'react';
import Card from '../../common/cards/QuickLinkCard'; // Adjust the import path as needed
import { FaLeaf, FaStethoscope, FaPlane, FaGraduationCap } from 'react-icons/fa';
import {carddata} from "../../../utils/Data"


const KenyaCardsSection = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12">
          Kenya: A Hub of Innovation and Growth
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cardData.map((card, index) => (
            <Card
              key={index}
              title={card.title}
              description={card.description}
              icon={card.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default KenyaCardsSection;