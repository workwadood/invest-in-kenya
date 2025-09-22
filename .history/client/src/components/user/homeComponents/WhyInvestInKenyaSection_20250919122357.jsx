// WhyInvestInKenya.jsx
import React from "react";
import { Colors } from "../../../utils/Data";

const WhyInvestInKenya = () => {
  return (
    <div className="bg-blue-50 max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3">
      <div className="max-w-4xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-4">
          Why Invest in Kenya
        </h2>
        {/* Paragraph */}
        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          Kenya stands out as a prime investment destination due to its robust
          economic growth, strategic geographical location, diversified economy,
          and a strong commitment to improving the ease of doing business.
          Benefit from an educated labor force, along with a rapidly developing
          infrastructure and a vibrant regional market.
        </p>
        {/* Button */}
        <button
          style={{ color: Colors.primary }}
          className="bg-transparent border border-gray-400 font-medium py-3 px-8 rounded-md hover:bg-gray-100 "
        >
          Learn more
        </button>
      </div>
    </div>
  );
};

export default WhyInvestInKenya;
