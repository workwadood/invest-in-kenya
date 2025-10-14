import React, { useState } from "react";
import { faqDataSet, Colors } from "../../utils/Data"; // use your Data.js colors

const FAQPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-inter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4">
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(90deg, ${Colors.primary} 0%, ${Colors.dark} 100%)`,
              }}
            >
              Frequently Asked Questions
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find quick answers to common queries or explore detailed guides for
            more information.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-6">
          {faqDataSet.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 transition duration-300 hover:shadow-2xl"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className={`w-full flex justify-between items-center p-6 text-left focus:outline-none transition duration-300 ${
                  activeIndex === index ? "bg-gray-100" : "hover:bg-gray-50"
                }`}
              >
                <span className="text-lg font-semibold text-gray-900">
                  {item.question}
                </span>
                <span
                  className={`transform transition-transform duration-300 ${
                    activeIndex === index ? "rotate-45" : "rotate-0"
                  } text-3xl font-light`}
                  style={{
                    color: activeIndex === index ? Colors.primary : Colors.dark,
                  }}
                >
                  +
                </span>
              </button>
              {activeIndex === index && (
                <div className="px-6 py-4 text-gray-700 border-t border-gray-200 bg-gray-50 transition-all duration-500 ease-in-out">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer / CTA */}
        <div className="mt-16 text-center">
          <p className="text-xl text-gray-600 mb-6">
            Still have questions? Reach out to our dedicated support team.
          </p>
          <a
            href="/contact-us"
            className="inline-block px-8 py-3 text-white font-bold rounded-full shadow-lg transition duration-300 transform hover:scale-105"
            style={{
              backgroundImage: `linear-gradient(45deg, ${Colors.primary} 0%, ${Colors.dark} 100%)`,
            }}
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
