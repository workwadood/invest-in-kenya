import React from "react";
import { FiActivity } from "react-icons/fi";

const developments = [
  {
    title: "New Telemedicine Initiative Launched in Rural Kenya",
    date: "Oct 18, 2024",
    description:
      "The Ministry of Health announced a new telemedicine program aiming to connect rural communities with specialized medical care, significantly reducing travel burden.",
  },
  {
    title: "Kenyatta National Hospital Acquires State-of-the-Art MRI Machine",
    date: "August 14, 2024",
    description:
      "KNH has upgraded its diagnostic capabilities with the new MRI machine, also enhancing precision in disease detection and treatment planning.",
  },
  {
    title: "Partnership to Boost Maternal and Child Health in Slums",
    date: "Oct 14, 2024",
    description:
      "A new collaboration between local NGOs and international partners aims to improve access to essential maternal and child health services in underserved urban areas.",
  },
  {
    title: "Innovations in Cancer Treatment Highlighted at Nairobi Conference",
    date: "July 18, 2024",
    description:
      "Medical experts gathered in Nairobi to discuss the latest breakthroughs in cancer therapies, focusing on personalized medicine and early detection methods.",
  },
  {
    title: "Ministry of Health Launches National Vaccination Campaign",
    date: "Oct 18, 2024",
    description:
      "The nationwide campaign is underway to increase immunization rates against preventable diseases, targeting all age groups across Kenya.",
  },
  {
    title: "Success Story: Community Health Workers Transforming Local Care",
    date: "Oct 30, 2024",
    description:
      "Stories emerge of dedicated community health workers making significant impacts in primary healthcare delivery, especially in remote areas of Kenya.",
  },
];

const DevelopmentCard = ({ title, date, description }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg hover:border-blue-400 transform hover:scale-[1.02] transition-all duration-200">
      <div className="flex items-center mb-4">
        <div className="bg-blue-100 p-2 rounded-full mr-4">
          <FiActivity className="h-6 w-6 text-blue-500" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-semibold text-gray-900">
            {title}
          </h3>
          <p className="text-xs text-gray-500">{date}</p>
        </div>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
        {description}
      </p>
    </div>
  );
};

const LatestHealthSection = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center mb-8">
          <FiActivity className="h-8 w-8 text-blue-500 mr-3" />
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Latest Health Sector Developments
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {developments.map((dev, index) => (
            <DevelopmentCard
              key={index}
              title={dev.title}
              date={dev.date}
              description={dev.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LatestHealthSection;
