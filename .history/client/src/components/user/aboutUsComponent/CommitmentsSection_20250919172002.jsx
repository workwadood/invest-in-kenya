import React from 'react';

const CommitmentsSection = () => {
  const missionText = "Our mission is to empower individuals and businesses to make informed investment decisions in Kenya by providing comprehensive, reliable, and up-to-date information. We aim to be the most trusted resource for economic insights and investment guidance.";
  const visionText = "Our vision is to empower individuals and businesses to make informed investment decisions in Kenya by providing comprehensive, reliable, and up-to-date information. We aim to be the most trusted resource for economic insights and investment guidance.";

  const values = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      ),
      title: "Authenticity",
      description: "Providing verified and reliable information to build trust and ensure informed decisions.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
          <path d="M19 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M5 3.87V21"></path>
        </svg>
      ),
      title: "Community",
      description: "Fostering a network of investors, businesses, and policymakers for collaborative growth.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 12h3a4 4 0 0 1 4 4v4h6v-4a4 4 0 0 1 4-4h3L12 2z"></path>
          <line x1="12" y1="12" x2="12" y2="12"></line>
        </svg>
      ),
      title: "Innovation",
      description: "Continuously seeking new ways to present data and more opportunities effectively.",
    },
  ];

  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">Our Commitments & Core Values</h2>

        {/* Mission and Vision Section */}
        <div className="flex flex-col md:flex-row justify-center items-start md:space-x-16 space-y-8 md:space-y-0 text-left mb-16">
          <div className="flex-1 max-w-lg">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">{missionText}</p>
          </div>
          <div className="flex-1 max-w-lg">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Our Vission</h3>
            <p className="text-gray-600 leading-relaxed">{visionText}</p>
          </div>
        </div>

        <hr className="border-t border-gray-300 w-full max-w-4xl mx-auto mb-16" />

        {/* Core Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="p-4 bg-gray-100 rounded-full mb-4">
                {value.icon}
              </div>
              <h4 className="text-xl font-semibold text-gray-800 mb-2">{value.title}</h4>
              <p className="text-gray-600 max-w-xs">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommitmentsSection;