import React from "react";
import { Colors } from "../../../utils/Data"; 
import { Link } from "react-router-dom";

const ContactUs = () => {
  return (
    <div className="bg-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto rounded-xl p-8 border border-green-300 shadow-sm">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          In Case of any Help
        </h2>
        <p className="text-gray-600 mb-6">
          If you have any questions about these Terms of Use, please contact us
          at:
        </p>
        <button
          style={{ backgroundColor: Colors.primary }}
          className="hover:opacity-90 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-transform transform hover:scale-105"
          onClick={() => alert("Contact us button clicked!")}
        >
          Contact Us
        </button>
      </div>
    </div>
  );
};

export default ContactUs;
