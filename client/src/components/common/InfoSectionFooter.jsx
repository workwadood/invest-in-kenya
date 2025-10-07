import React from "react";
import { Link } from "react-router-dom";
import { Colors } from "../../utils/Data"; // ✅ import your color palette

const InfoSectionFooter = ({
  title,
  description,
  buttonText,
  buttonLink = "/", // default if no link is passed
}) => {
  return (
    <div
      style={{
        background: "linear-gradient(to bottom, #f8ecd1 0%, #f4e1b8 100%)", // 🌟 soft light gold background
      }}
      className="py-20 px-4"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-4">
          {title}
        </h2>

        {/* Paragraph */}
        <p className="text-gray-700 text-lg mb-8 leading-relaxed">
          {description}
        </p>

        {/* Button */}
        {buttonText && (
          <Link to={buttonLink}>
            <button
              style={{
                color: "#fff",
                backgroundColor: Colors.primary, // ✅ Green button from your Colors object
                border: `1px solid ${Colors.primary}`,
              }}
              className="font-medium py-3 px-8 rounded-md hover:opacity-90 transition"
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
