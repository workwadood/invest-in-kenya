import React from 'react';
import Card from '../../common/cards/QuickLinkCard'; // Adjust the import path as needed
import { FaLeaf, FaStethoscope, FaPlane, FaGraduationCap } from 'react-icons/fa';
import {carddata} from "../../../utils/Data"

// The data for each card is stored in an array of objects
const cardData = [
  {
    icon: FaLeaf,
    title: "Agriculture",
    description: "Fertile lands and diverse climates offer vast opportunities in farming, agro-processing,export.",
  },
  {
    icon: FaStethoscope,
    title: "Health",
    description: "A hub for innovation with better hospitals, developed machinery and advance treatments",
  },
  {
    icon: FaPlane,
    title: "Tourism",
    description: "Fertile lands and diverse climates offer vast opportunities in farming, agro-processing,export.",
  },
  {
    icon: FaGraduationCap,
    title: "Education",
    description: "Introduced to provide universal access to primary schooling, significantly increasing enrollment rates across all counties",
  },
];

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