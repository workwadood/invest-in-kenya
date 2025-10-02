import React from "react";
import { Link } from "react-router-dom";

const InfoSectionFooter = ({
  title,
  description,
  buttonText,
  buttonLink = "/", // default if no link is passed
  buttonColor = "blue",
  bgColor = "bg-white",
}) => {
  return (
    <div className={`${bgColor} py-20 px-4`}>
      <div className="max-w-4xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-4">
          {title}
        </h2>

        {/* Paragraph */}
        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          {description}
        </p>

        {/* Button */}
        {buttonText && (
          <Link to={buttonLink}>
            <button
              style={{ color: buttonColor }}
              className="bg-transparent border border-gray-400 font-medium py-3 px-8 rounded-md hover:bg-white transition"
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
