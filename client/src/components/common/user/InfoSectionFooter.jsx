import React from "react";
import { Link } from "react-router-dom";
import { Colors } from "../../../utils/Data";

const InfoSectionFooter = ({
  title,
  description,
  buttonText,
  buttonLink = "/",
}) => {
  return (
    <div className="py-20 px-4 bg-gradient-to-b from-[#e6f3ea] to-[#cde8d5]">
      <div className="max-w-4xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
          {title}
        </h2>

        {/* Paragraph */}
        <p className="text-gray-700 text-lg mb-8 leading-relaxed max-w-3xl mx-auto">
          {description}
        </p>

        {/* Button */}
        {buttonText && (
          <Link to={buttonLink}>
            <button
              style={{ backgroundColor: Colors.primary, borderColor: Colors.primary }}
              className="font-medium py-3 px-8 rounded-md text-white border hover:bg-white  transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[${Colors.primary}]"
            >
              {buttonText}
            </button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default InfoSectionFooter;
