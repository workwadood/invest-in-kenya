import React from 'react';

const ReadyToInvest = () => {
  const handleContactClick = () => {
    // In a real application, you would add logic here to open a contact form,
    // navigate to a contact page, or trigger an API call.
    alert("You clicked the 'Contact our Investment Team' button! A contact form or page would appear here.");
  };

  return (
    <div className="bg-gray-100 py-24 px-4 sm:px-6 lg:px-8 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Ready to Invest?</h2>
        <p className="text-xl text-gray-600 leading-relaxed mb-8">
          Our team is ready to provide tailored advice and connect you with the right opportunities.
          Reach out today to discuss your investment goals.
        </p>
        <button
          className="bg-blue-500 text-white font-medium px-8 py-4 rounded-lg shadow-lg hover:bg-blue-600 transition-colors duration-300"
          onClick={handleContactClick}
        >
          Contact our Investment Team
        </button>
      </div>
    </div>
  );
};

export default ReadyToInvest;