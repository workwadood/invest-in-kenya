import React from "react";
import { Colors } from "../../../utils/Data"; 

const StatCard = ({ stat }) => {
  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-lg border border-gray-100 
      transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer">
      <div className="flex items-center justify-between flex-wrap gap-3">
        {/* Icon */}
        <div
          className="p-3 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: stat.bgColor || Colors.primary }}
        >
          <stat.icon size={26} className="text-white" />
        </div>

        {/* Value */}
        <p className="text-2xl sm:text-3xl font-extrabold text-gray-800 leading-tight">
          {stat.value}
        </p>
      </div>
      <h4 className="text-xs sm:text-sm font-medium text-gray-500 mt-4 uppercase tracking-wider text-center sm:text-left">
        {stat.title}
      </h4>
    </div>
  );
};

export default StatCard;
