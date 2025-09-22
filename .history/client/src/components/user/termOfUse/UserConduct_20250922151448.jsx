import React from 'react';

const UserConduct = () => {
  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto rounded-xl p-8 border border-green-300 shadow-sm">
        <div className="flex items-center mb-8">
          {/* User Icon */}
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500 mr-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <h2 className="text-4xl font-bold text-gray-800">User Conduct</h2>
        </div>

        {/* User Responsibility Section */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">User Responsibility</h3>
          <p className="text-gray-600 leading-relaxed">
            You agree to use the Invest in Kenya website and services only for lawful purposes and in a manner that
            does not infringe the rights of, restrict, or inhibit anyone else's use and enjoyment of the site. You are
            solely responsible for your conduct and any content that you submit, post, or display on or through our
            platform.
          </p>
        </div>

        {/* Prohibited Activities Section */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Prohibited Activities</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            You agree not to engage in any of the following prohibited activities:
          </p>
          <ul className="list-none space-y-2 text-gray-600">
            <li className="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <rect width="20" height="20" x="2" y="2" rx="2" ry="2"></rect>
              </svg>
              <span>Using the site for any illegal or unauthorized purpose.</span>
            </li>
            <li className="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <rect width="20" height="20" x="2" y="2" rx="2" ry="2"></rect>
              </svg>
              <span>Impersonating any person, or falsely stating or misrepresenting your affiliation with a person.</span>
            </li>
            <li className="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <rect width="20" height="20" x="2" y="2" rx="2" ry="2"></rect>
              </svg>
              <span>Uploading, posting, or transmitting any content that is unlawful, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, or otherwise objectionable.</span>
            </li>
            <li className="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <rect width="20" height="20" x="2" y="2" rx="2" ry="2"></rect>
              </svg>
              <span>Attempting to gain unauthorized access to the site or its related systems or networks.</span>
            </li>
            <li className="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <rect width="20" height="20" x="2" y="2" rx="2" ry="2"></rect>
              </svg>
              <span>Introducing viruses, Trojan horses, worms, logic bombs, or other material that is malicious or technologically harmful.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UserConduct;
