import React from 'react';
import Card from '../../common/QuickLinkCard';
import { 
    IoBulbOutline,       // instead of IoLightbulb
    IoBriefcaseOutline,
    IoInformationCircleOutline,
    IoGlobeOutline,
    IoSchoolOutline,
    IoHeartOutline,
    IoNutritionOutline,
    IoBusinessOutline
  } from "react-icons/io5";
 import {QuickLinksGrid} from "../../../utils/Data"
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-12">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Quick Links</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <Card key={index} {...card} />
        ))}
      </div>
    </div>
  );
};

export default QuickLinksGrid;
