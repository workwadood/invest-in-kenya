import React from "react";
import { Colors } from "../../../utils/Data";


const InfoCard = ({ title, description, link }) => {
  return (
    <div className="rounded-lg shadow-md border border-green-400 p-6 flex flex-col items-start space-y-4">
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      <a
        href={link}
        className="hover:underline text-sm font-medium"
        style={{ color: Colors.primary }}
      >
        Read More &rarr;
      </a>
    </div>
  );
};

export default InfoCard;
