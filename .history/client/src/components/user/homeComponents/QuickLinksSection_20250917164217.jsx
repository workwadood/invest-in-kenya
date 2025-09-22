// QuickLinks.jsx

import React from 'react';

// Reusable Card Component
const Card = ({ icon, title, description, href }) => {
  return (
    <a href={href} className="flex flex-col items-center p-4 bg-white rounded-lg shadow-md transition-shadow hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer text-center">
      <div className="text-blue-500 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">
        {title}
      </h3>
      <p className="text-gray-600 text-sm">
        {description}
      </p>
    </a>
  );
};

// Main Quick Links Component
const QuickLinksSection = () => {
  // You can define a data array to make it more scalable
  const links = [
    {
      title: "Why Kenya?",
      description: "Discover compelling reasons why Kenya is ideal destination for next investment.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.674M12 3v12m-5.414-2.828a2 2 0 010-2.828l5.414-5.414a2 2 0 012.828 0l5.414 5.414a2 2 0 010 2.828L14.828 17H9.663z" />
        </svg>
      ),
      href: "#why-kenya",
    },
    {
      title: "Business Opportunities",
      description: "Explore high-potential sectors and emerging markets offering returns on investment.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.181 0-6.168-.809-8.86-2.245M21 13.255v1.238a2.999 2.999 0 01-2.999 2.999H5.999a2.999 2.999 0 01-2.999-2.999v-1.238M21 13.255A23.931 23.931 0 0112 15c-3.181 0-6.168-.809-8.86-2.245" />
        </svg>
      ),
      href: "#business-opportunities",
    },
    {
      title: "Region Information",
      description: "Detailed profiles of Kenya’s regions, highlighting all 47 Counties.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      href: "#region-information",
    },
    {
      title: "Government Services",
      description: "Access essential government services and regulatory information for investors.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1H7" />
        </svg>
      ),
      href: "#government-services",
    },
    {
      title: "Education by Country",
      description: "Learn about educational facilities and workforce related programs in countries.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21h-2a2 2 0 01-2-2V9a2 2 0 012-2h2a2 2 0 012 2v12a2 2 0 01-2 2zM12 21h2a2 2 0 002-2V9a2 2 0 00-2-2h-2a2 2 0 00-2 2v12a2 2 0 002 2zM12 21h-2a2 2 0 01-2-2V9a2 2 0 012-2h2a2 2 0 012 2v12a2 2 0 01-2 2z" />
        </svg>
      ),
      href: "#education",
    },
    {
      title: "Health by Country",
      description: "Understand healthcare infrastructure and health initiatives across countries.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      ),
      href: "#health",
    },
    {
      title: "Agriculture",
      description: "Discover sports facilities, development programs, events across countries.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 005.656 5.656l1.232-1.232M10.172 13.828a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.232 1.232" />
        </svg>
      ),
      href: "#agriculture",
    },
    {
      title: "Tourism",
      description: "Explore financial services, bank, investment opportunity available in each county.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-2m-3 0V3m1-1v20" />
        </svg>
      ),
      href: "#tourism",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 md:px-6 lg:px-2 lg:py-3">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Quick Links</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {links.map((link) => (
          <Card
            key={link.title}
            title={link.title}
            description={link.description}
            icon={link.icon}
            href={link.href}
          />
        ))}
      </div>
    </div>
  );
};

export default QuickLinksSection;