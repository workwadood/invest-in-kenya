import React from "react";
import { FiCheckCircle } from "react-icons/fi"; // react-icons se check icon
import { Colors } from "../../../utils/Data"; // Colors import

const Disclaimer = () => {
  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto rounded-xl p-8 border border-green-300 shadow-sm">
        <div className="flex items-center mb-8">
          {/* React Icon */}
          <FiCheckCircle
            className="h-10 w-10 mr-4"
            style={{ color: Colors.primary }}
          />
          <h2 className="text-4xl font-bold text-gray-800">
            Disclaimer of Warranties
          </h2>
        </div>
        <p className="text-gray-600 leading-relaxed mb-4">
          The Invest in Kenya website and all content, materials, information,
          products, and services included on or otherwise made available to you
          through this site are provided by Invest in Kenya on an "as is" and
          "as available" basis, unless otherwise specified in writing. Invest in
          Kenya makes no representations or warranties of any kind, express or
          implied, as to the operation of this site or the information, content,
          materials, products, or services included on or otherwise made
          available to you through this site, unless otherwise specified in
          writing.
        </p>
        <p className="text-gray-600 leading-relaxed">
          You expressly agree that your use of this site is at your sole risk.
          To the full extent permissible by applicable law, Invest in Kenya
          disclaims all warranties, express and implied, including, but not
          limited to, implied warranties of merchantability and fitness for a
          particular purpose.
        </p>
      </div>
    </div>
  );
};

export default Disclaimer;
