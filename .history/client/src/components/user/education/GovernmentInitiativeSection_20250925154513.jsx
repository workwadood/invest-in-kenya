import React, { useState } from 'react';

const GovernmentInitiativeSection = () => {
  const [activeInitiative, setActiveInitiative] = useState(null);

  const initiatives = [
    {
      title: "Free Primary Education Program",
      description:
        "Introduced to provide universal access to primary schooling, significantly increasing enrollment rates across all counties. This initiative covers tuition fees and ensures every child has the opportunity to attend school, fostering a more literate population and laying the groundwork for future economic growth.",
    },
    {
      title: "Digital Literacy Project (DLP)",
      description:
        "A program aimed at integrating technology into the education system, providing digital devices to primary school students and training teachers on digital pedagogy. The goal is to equip students with essential ICT skills from an early age, preparing them for a technology-driven world.",
    },
    {
      title: "Technical and Vocational Education Training (TVETs) Expansion",
      description:
        "An initiative to promote and expand TVET institutions to provide students with practical skills and knowledge. This program is designed to bridge the gap between academic learning and industry demands, enhancing youth employability and contributing to national development.",
    },
    {
      title: "Higher Education Scholarship Fund",
      description:
        "A fund established to provide financial assistance to deserving students pursuing higher education. The scholarships are intended to reduce the financial burden on families and ensure that talented students, regardless of their socioeconomic background, can access quality university education.",
    },
    {
      title: "International Scholarships",
      description:
        "A program that sponsors top-performing students to study in prestigious universities abroad. This initiative aims to expose Kenyan students to global academic standards and bring back new knowledge and skills to contribute to the country's development.",
    },
  ];

  const handleToggle = (index) => {
    setActiveInitiative(activeInitiative === index ? null : index);
  };

  return (
    <div className="bg-white font-sans antialiased px-4 sm:px-6 lg:px-8 py-8">
      <div className="container mx-auto max-w-7xl">
        {/* Government Initiatives Section */}
        <div className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center sm:text-left">
            Government Initiatives
          </h2>
          <div className="space-y-4">
            {initiatives.map((initiative, index) => (
              <div
                key={index}
                className="border-b border-gray-200 rounded-md overflow-hidden"
              >
                <button
                  className="flex justify-between items-center w-full py-3 sm:py-4 px-2 sm:px-4 text-left font-semibold text-gray-900 hover:bg-gray-50"
                  onClick={() => handleToggle(index)}
                >
                  <span className="text-sm sm:text-base md:text-lg">
                    {initiative.title}
                  </span>
                  <svg
                    className={`h-4 w-4 sm:h-5 sm:w-5 transform transition-transform duration-300 ${
                      activeInitiative === index ? "rotate-180" : ""
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                {activeInitiative === index && (
                  <p className="pb-4 px-2 sm:px-4 text-gray-700 text-sm sm:text-base leading-relaxed">
                    {initiative.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GovernmentInitiativeSection;
