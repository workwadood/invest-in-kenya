import React from "react";
import { FiInfo } from "react-icons/fi"; // react-icons
import { Colors } from "../../../utils/Data"; // custom colors

const PrivacyPolicy = () => {
  return (
    <div className="bg-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto rounded-xl p-8 border border-green-300 shadow-sm">
        <div className="flex items-center mb-8">
          {/* Info Icon */}
          <FiInfo
            className="h-10 w-10 mr-4"
            style={{ color: Colors.primary }}
          />
          <h2 className="text-xl sm:text-3xl font-bold text-gray-800">
            Privacy Policy
          </h2>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
          Your use of the Invest in Kenya website is also governed by our
          Privacy Policy, which details how we collect, use, and protect your
          personal information. By using our website, you consent to the data
          practices described in our Privacy Policy. We strongly encourage you
          to review our Privacy Policy to understand our practices.
        </p>

        <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
          Our commitment to your privacy is paramount, and we adhere to strict
          data protection regulations to safeguard your information.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
