import React, { useState } from "react";
import { faqData } from "../../../utils/Data";

const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button
        className="flex justify-between items-center w-full py-4 text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-medium text-gray-900">{question}</span>
        <svg
          className={`w-6 h-6 transition-transform transform ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          ></path>
        </svg>
      </button>
      {isOpen && (
        <div className="pb-4 text-gray-700">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
};

const TourismFaqSection = () => {
  return (
    <div className="bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
            Ready to Explore Kenya?
          </h1>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
            Your adventure begins here. Plan your unforgettable journey or
            discover opportunities to make Kenya your home. We're here to guide
            you every step of the way.
          </p>
        </div>

        <div className="max-w-7xl mx-auto mb-16">
          {faqData.map((item, index) => (
            <FaqItem
              key={index}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TourismFaqSection;
