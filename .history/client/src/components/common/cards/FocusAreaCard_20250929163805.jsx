// FocusAreaCard.jsx
import React from "react";
import * as FiIcons from "react-icons/fi";
import { Colors } from "../../../utils/Data";
import { Link } from "react-router-dom"; // 👈 import Link

const FocusAreaCard = ({ area }) => {
  const IconComponent = FiIcons[area.icon]; // string se component

  return (
    <div className="bg-gray-100 rounded-xl shadow-lg p-6 flex flex-col items-center text-center transition-transform transform hover:scale-105 duration-300">
      {IconComponent && (
        <IconComponent
          className="h-10 w-10 mb-4"
          style={{ color: Colors.primary }}
        />
      )}
      <h3 className="text-xl font-semibold text-gray-800 mb-2">
        {area.title}
      </h3>
      <p className="text-gray-600 mb-4">{area.description}</p>

      {/* 👇 Explore button with link */}
      <Link to={area.link || "/opportunities"}>
        <button
          className="px-6 py-2 rounded-full font-medium transition-colors duration-300"
          style={{ backgroundColor: Colors.primary, color: "white" }}
        >
          Explore
        </button>
      </Link>
    </div>
  );
};

export default FocusAreaCard;
