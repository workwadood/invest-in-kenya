import React from "react";
import { Link } from "react-router-dom";
import { Colors } from "../../../utils/Data";

const QuickLinkCard = ({ title, description, icon: Icon, to }) => {
  return (
    <Link
      to={to}
      className="bg-gray-100 shadow-sm hover:shadow-md transition-shadow rounded-lg p-6 flex flex-col items-center gap-4 cursor-pointer text-center"
    >
      <div className="text-5xl" style={{ color: Colors.primary }}>
        <Icon />
      </div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </Link>
  );
};

export default QuickLinkCard;
