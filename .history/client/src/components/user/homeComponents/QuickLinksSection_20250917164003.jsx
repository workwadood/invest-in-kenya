// QuickLinksSection.jsx

import React from 'react';
import { PiLightbulb } from 'react-icons/pi';
import { MdWorkOutline, MdOutlineAgriculture } from 'react-icons/md';
import { LuFileText, LuShieldEllipsis } from 'react-icons/lu'; // Corrected icon name
import { PiGraduationCapLight } from 'react-icons/pi';
import { IoIosHeartEmpty } from 'react-icons/io';
import { BiBuildingHouse } from 'react-icons/bi';

// Reusable Card Component (remains the same)
const Card = ({ icon, title, description, href }) => {
  return (
    <a 
      href={href}
      className="flex flex-col items-center p-4 md:p-6 bg-white rounded-lg shadow-sm transition-shadow duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer text-center"
    >
      <div className="text-blue-500 mb-4 text-4xl">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">
        {title}
      </h3>
      <p className="text-gray-600 text-sm px-2">
        {description}
      </p>
    </a>
  );
};

// Main Quick Links Section Component (updated links array)
const QuickLinks = () => {
  const links = [
    // ... (other links are the same)
    {
      title: "Region Information",
      description: "Detailed profiles of Kenya’s regions, highlighting all 47 Counties.",
      icon: <LuFileText />, // Corrected icon usage
      href: "#region-information",
    },
    // ... (other links are the same)
  ];

  return (
    <div className="bg-gray-100 py-8 px-4 md:px-8 lg:px-2 lg:py-3">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Quick Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {links.map((link) => (
            <Card
              key={link.title}
              title={link.title}
              description={link.description}
              icon={link.icon}
              href={link.href}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickLinks;