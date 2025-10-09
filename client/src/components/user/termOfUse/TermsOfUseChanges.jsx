import React from "react";
import { FiClock } from "react-icons/fi"; // react-icons se clock icon
import { Colors } from "../../../utils/Data"; // apna Colors import karo

const TermsOfUseChanges = () => {
  return (
    <div className="bg-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto rounded-xl p-8 border border-green-300 shadow-sm">
        <div className="flex items-center mb-8">
          {/* React Icon */}
          <FiClock
            className="h-10 w-10 mr-4"
            style={{ color: Colors.primary }}
          />
          <h2 className="text-3xl font-bold text-gray-800">
            Changes to Terms of Use
          </h2>
        </div>
        <p className="text-gray-600 leading-relaxed mb-4">
          Invest in Kenya reserves the right, at its sole discretion, to modify
          or replace these Terms of Use at any time. If a revision is material,
          we will try to provide at least 30 days' notice prior to any new terms
          taking effect. What constitutes a material change will be determined
          at our sole discretion.
        </p>
        <p className="text-gray-600 leading-relaxed">
          By continuing to access or use our website after those revisions
          become effective, you agree to be bound by the revised terms. If you
          do not agree to the new terms, please stop using the website.
        </p>
      </div>
    </div>
  );
};

export default TermsOfUseChanges;
