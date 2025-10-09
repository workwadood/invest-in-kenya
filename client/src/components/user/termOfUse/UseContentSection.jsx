import React from "react";
import { FiFileText } from "react-icons/fi";
import { Colors } from "../../../utils/Data"; // import your Colors

const UseContentSection = () => {
  return (
    <div className="bg-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto rounded-xl p-8 border border-green-300 shadow-sm">
        <div className="flex items-center mb-8">
          {/* Icon for Use of Content */}
          <FiFileText
            className="h-10 w-10 mr-4"
            style={{ color: Colors.primary }}
          />
          <h2 className="text-xl sm:text-3xl font-bold text-gray-800">
            Use of Content
          </h2>
        </div>

        {/* Content Ownership Section */}
        <div className="mb-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">
            Content Ownership
          </h3>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            All content on the Invest in Kenya website, including text,
            graphics, logos, images, audio clips, digital downloads, and data
            compilations, is the property of Invest in Kenya or its content
            suppliers and is protected by international copyright laws. The
            compilation of all content on this site is the exclusive property of
            Invest in Kenya.
          </p>
        </div>

        {/* Permitted Use Section */}
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">
            Permitted Use
          </h3>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            You are granted a limited, non-exclusive, non-transferable,
            revocable license to access and use the Invest in Kenya website and
            its content for your personal, non-commercial use only. This license
            does not include any resale or commercial use of this site or its
            contents; any collection and use of any product listings,
            descriptions, or prices; any derivative use of this site or its
            contents; any downloading or copying of account information for the
            benefit of another merchant; or any use of data mining, robots, or
            similar data gathering and extraction tools.
          </p>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base mt-4">
            You may not reproduce, duplicate, copy, sell, resell, visit, or
            otherwise exploit for any commercial purpose any portion of this
            site without express written consent of Invest in Kenya.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UseContentSection;
