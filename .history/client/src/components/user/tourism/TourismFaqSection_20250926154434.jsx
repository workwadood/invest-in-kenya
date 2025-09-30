import React, { useState } from 'react';

const faqData = [
  {
    question: "What are the visa requirements for visiting Kenya?",
    answer: "Most visitors to Kenya require an e-visa, which can be obtained online before travel. The requirements vary based on your country of origin, so it's best to check the official e-visa portal for specific details.",
  },
  {
    question: "How can I obtain a residency permit in Kenya?",
    answer: "Residency permits are issued by the Directorate of Immigration Services. The process and requirements depend on the category of residency you are applying for, such as employment, investment, or family ties.",
  },
  {
    question: "What is the cost of living like in Kenya?",
    answer: "The cost of living varies significantly between urban and rural areas. Major cities like Nairobi can be expensive, but overall, it's generally lower than in many Western countries, particularly for food and transportation.",
  },
  {
    question: "What are the healthcare options available?",
    answer: "Kenya has a mix of public and private healthcare facilities. Private hospitals, especially in major cities, offer high-quality care with modern facilities. Health insurance is highly recommended for all residents and visitors.",
  }
];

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
          className={`w-6 h-6 transition-transform transform ${isOpen ? 'rotate-180' : 'rotate-0'}`}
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
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Your Guide to Living in Kenya
          </h1>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
            Essential information for visitors and potential residents, covering everything from visa requirements to daily life and healthcare in Kenya.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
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
