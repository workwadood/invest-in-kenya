import React from 'react';

const WhyPartner = () => {
  const reasons = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
          <path d="M2 12l10 5 10-5"></path>
          <path d="M2 17l10 5 10-5"></path>
        </svg>
      ),
      title: "Verified Opportunities",
      description: "Benefit from our rigorous due diligence process that ensures authentic investment opportunities.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 6L6 12l6 6"></path>
          <path d="M12 18L18 12l-6-6"></path>
        </svg>
      ),
      title: "Community Support",
      description: "Join a thriving community of investors and experts, fostering collaboration and shared insights.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l-5 5-5-5-2 16h24z"></path>
        </svg>
      ),
      title: "Real-Time Updates",
      description: "Access the latest news and market intelligence directly from the source, ensuring you're always ahead.",
    },
  ];

  const handleReasonClick = (reason) => {
    alert(`You clicked on the ${reason.title} card!`);
  };

  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">Why Partner with Invest in Kenya?</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl border border-green-300 shadow-sm p-8 flex flex-col items-center text-center transition-transform transform hover:scale-105 duration-300 cursor-pointer"
              onClick={() => handleReasonClick(reason)}
            >
              <div className="p-3 rounded-full mb-4">
                {reason.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{reason.title}</h3>
              <p className="text-gray-600 max-w-xs">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyPartner;