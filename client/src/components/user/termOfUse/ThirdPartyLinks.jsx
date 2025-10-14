import React from "react";
import { FiLink } from "react-icons/fi"; // react-icons se link icon
import { Colors } from "../../../utils/Data"; // apna Colors import karo

const ThirdPartyLinks = () => {
  return (
    <div className="bg-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto rounded-xl p-8 border border-green-300 shadow-sm">
        <div className="flex items-center mb-8">
          {/* React Icon */}
          <FiLink
            className="h-10 w-10 mr-4"
            style={{ color: Colors.primary }}
          />
          <h2 className="text-3xl font-bold text-gray-800">
            Links to Third-Party Websites
          </h2>
        </div>
        <p className="text-gray-600 leading-relaxed mb-4">
          The Invest in Kenya website may contain links to third-party websites
          that are not owned or controlled by Invest in Kenya. We have no
          control over, and assume no responsibility for, the content, privacy
          policies, or practices of any third-party websites. You acknowledge
          and agree that Invest in Kenya shall not be responsible or liable,
          directly or indirectly, for any damage or loss caused or alleged to be
          caused by or in connection with use of or reliance on any such
          content, goods or services available on or through any such websites
          or services.
        </p>
        <p className="text-gray-600 leading-relaxed">
          We strongly advise you to read the terms and conditions and privacy
          policies of any third-party websites that you visit.
        </p>
      </div>
    </div>
  );
};

export default ThirdPartyLinks;
