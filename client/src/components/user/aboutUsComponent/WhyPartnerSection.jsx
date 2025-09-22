// WhyPartner.jsx
import React from "react";
import { reasons, Colors } from "../../../utils/Data";
import * as FiIcons from "react-icons/fi"; 

const iconMap = {
  Building: FiIcons.FiLayers,
  Users: FiIcons.FiUsers,
  Bell: FiIcons.FiBell,
};

const WhyPartner = () => {
  const handleReasonClick = (reason) => {
    alert(`You clicked on the ${reason.title} card!`);
  };

  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-8 sm:mb-12">
          Why Partner with Invest in Kenya?
        </h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          {reasons.map((reason, index) => {
            const IconComponent = iconMap[reason.icon];
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-green-300 shadow-sm p-8 flex flex-col items-center text-center transition-transform transform hover:scale-105 duration-300 cursor-pointer"
                onClick={() => handleReasonClick(reason)}
              >
                <div className="p-3 rounded-full mb-4">
                  {IconComponent && (
                    <IconComponent
                      className="h-10 w-10 mb-4"
                      style={{ color: Colors.primary }}
                    />
                  )}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {reason.title}
                </h3>
                <p className="text-gray-600 max-w-xs">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WhyPartner;
