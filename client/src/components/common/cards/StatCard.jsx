// components/dashboard/StatCard.jsx
import React from "react";
import { Colors } from "../../../utils/Data";
import { 
  HiOutlineCurrencyDollar as DollarSign,
  HiOutlineBriefcase as Briefcase,
  HiOutlineDocumentText as FileText
} from 'react-icons/hi';

const iconsMap = {
  DollarSign: DollarSign,
  Briefcase: Briefcase,
  FileText: FileText,
};

const StatCard = ({ title, value, unit, change, icon }) => {
  const isPositive = change.includes('+');
  const IconComponent = iconsMap[icon];

  return (
    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <h3 className="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
          {title}
        </h3>
        {IconComponent && <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: Colors.primary }} />}
      </div>
      <div className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-baseline mb-2">
        {unit && <span className="text-base sm:text-xl mr-1 text-gray-500">{unit}</span>}
        {value}
      </div>
      <p className={`text-[11px] sm:text-xs font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {change}
      </p>
    </div>
  );
};

export default StatCard;
