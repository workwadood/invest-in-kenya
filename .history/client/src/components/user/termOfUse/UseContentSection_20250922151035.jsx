import React from 'react';

const UseContentSection = () => {
  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto rounded-xl p-8 border border-green-300 shadow-sm">
        <div className="flex items-center mb-8">
          {/* Icon for Use of Content */}
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500 mr-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
          </svg>
          <h2 className="text-4xl font-bold text-gray-800">Use of Content</h2>
        </div>

        {/* Content Ownership Section */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">Content Ownership</h3>
          <p className="text-gray-600 leading-relaxed">
            All content on the Invest in Kenya website, including text, graphics, logos, images, audio clips, digital
            downloads, and data compilations, is the property of Invest in Kenya or its content suppliers and is protected
            by international copyright laws. The compilation of all content on this site is the exclusive property of Invest in
            Kenya.
          </p>
        </div>

        {/* Permitted Use Section */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">Permitted Use</h3>
          <p className="text-gray-600 leading-relaxed">
            You are granted a limited, non-exclusive, non-transferable, revocable license to access and use the Invest in
            Kenya website and its content for your personal, non-commercial use only. This license does not include any
            resale or commercial use of this site or its contents; any collection and use of any product listings,
            descriptions, or prices; any derivative use of this site or its contents; any downloading or copying of account
            information for the benefit of another merchant; or any use of data mining, robots, or similar data gathering
            and extraction tools.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            You may not reproduce, duplicate, copy, sell, resell, visit, or otherwise exploit for any commercial purpose any
            portion of this site without express written consent of Invest in Kenya.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UseContentSection;