import React from 'react';

const developments = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m-5 4h8a2 2 0 002-2V6a2 2 0 00-2-2H7a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "New Telemedicine Initiative Launched in Rural Kenya",
    date: "Oct 18, 2024",
    description: "The Ministry of Health announced a new telemedicine program aiming to connect rural communities with specialized medical care, significantly reducing travel burden."
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m-5 4h8a2 2 0 002-2V6a2 2 0 00-2-2H7a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Kenyatta National Hospital Acquires State-of-the-Art MRI Machine",
    date: "August 14, 2024",
    description: "KNH has upgraded its diagnostic capabilities with the new MRI machine, also enhancing precision in disease detection and the treatment planning across various departments as well."
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m-5 4h8a2 2 0 002-2V6a2 2 0 00-2-2H7a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Partnership to Boost Maternal and Child Health in Slums",
    date: "Oct 14, 2024",
    description: "A new collaboration between local NGOs and international partners that aims to improve the access to essential maternal and child health services in the underserved urban areas."
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m-5 4h8a2 2 0 002-2V6a2 2 0 00-2-2H7a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Innovations in Cancer Treatment Highlighted at Nairobi Conference",
    date: "July 18, 2024",
    description: "Medical experts gathered in Nairobi to discuss the latest breakthroughs in the cancer therapies, focusing the on personalized medicine and also on early detection methods."
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m-5 4h8a2 2 0 002-2V6a2 2 0 00-2-2H7a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Ministry of Health Launches National Vaccination Campaign",
    date: "Oct 18, 2024",
    description: "The nationwide campaign is underway to increase the immunization rates against the common preventable diseases, and targeting all the age groups across Kenya also."
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m-5 4h8a2 2 0 002-2V6a2 2 0 00-2-2H7a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Success Story: Community Health Workers Transforming Local Care",
    date: "Oct 30, 2024",
    description: "Stories emerge of the dedicated community health workers making significant impacts in the primary healthcare delivery, especially in the remote areas of Kenya and all around."
  }
];

const DevelopmentCard = ({ icon, title, date, description }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex items-center mb-4">
        <div className="bg-blue-100 p-2 rounded-full mr-4">
          {icon}
        </div>
        <div>
          <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
          <p className="text-xs text-gray-500">{date}</p>
        </div>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

const LatestHealthSection = () => {
  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center mb-8">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-600 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Latest Health Sector Developments
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {developments.map((dev, index) => (
            <DevelopmentCard
              key={index}
              icon={dev.icon}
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