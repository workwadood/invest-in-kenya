import React from "react";
import { FiUser, FiSquare } from "react-icons/fi"; // react-icons
import { Colors } from "../../../utils/Data"; // your custom colors

const UserConduct = () => {
  return (
    <div className="bg-white  py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto rounded-xl p-8 border border-green-300 shadow-sm">
        <div className="flex items-center mb-2">
          {/* User Icon */}
          <FiUser
            className="h-10 w-10 mr-4"
            style={{ color: Colors.primary }}
          />
          <h2 className="text-xl sm:text-3xl font-bold text-gray-800">
            User Conduct
          </h2>
        </div>

        {/* User Responsibility Section */}
        <div className="mb-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">
            User Responsibility
          </h3>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            You agree to use the Invest in Kenya website and services only for
            lawful purposes and in a manner that does not infringe the rights
            of, restrict, or inhibit anyone else's use and enjoyment of the
            site. You are solely responsible for your conduct and any content
            that you submit, post, or display on or through our platform.
          </p>
        </div>

        {/* Prohibited Activities Section */}
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4">
            Prohibited Activities
          </h3>
          <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
            You agree not to engage in any of the following prohibited
            activities:
          </p>
          <ul className="list-none space-y-3 text-gray-600 text-sm sm:text-base">
            {[
              "Using the site for any illegal or unauthorized purpose.",
              "Impersonating any person, or falsely stating or misrepresenting your affiliation with a person.",
              "Uploading, posting, or transmitting any content that is unlawful, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, or otherwise objectionable.",
              "Attempting to gain unauthorized access to the site or its related systems or networks.",
              "Introducing viruses, Trojan horses, worms, logic bombs, or other material that is malicious or technologically harmful.",
            ].map((item, i) => (
              <li key={i} className="flex items-start">
                <FiSquare
                  className="h-5 w-5 mr-2 flex-shrink-0"
                  style={{ color: Colors.primary }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UserConduct;
