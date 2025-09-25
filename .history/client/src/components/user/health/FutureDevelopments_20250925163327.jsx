import React from 'react';

const futureDevelopments = [
  {
    region: "All Regions",
    title: "Digital Health Transformation",
    description: "Implementing advanced telemedicine platforms and electronic health records to improve accessibility and efficiency across all healthcare facilities in Kenya."
  },
  {
    region: "Nairobi Region",
    title: "Infrastructure Expansion",
    description: "Investing in the construction of new regional hospitals and upgrading existing medical centers to enhance capacity and specialized service delivery."
  },
  {
    region: "Northern Region",
    title: "Preventive Care Initiatives",
    description: "Launching nationwide campaigns focused on disease prevention, health education, and promotion of healthy lifestyles to reduce the burden of chronic illnesses."
  },
  {
    region: "Rift Valley Region",
    title: "Medical Research & Innovation",
    description: "Fostering a culture of research and innovation through funding and partnerships to develop local solutions for pressing health challenges and improve patient outcomes."
  },
  {
    region: "Lake Region",
    title: "Access to Affordable Medicines",
    description: "Expanding pharmaceutical manufacturing, improving distribution systems, and supporting local innovation to make medicines and treatments affordable for every Kenyan."
  },
  {
    region: "Mountain Region",
    title: "Workforce Development",
    description: "Strengthening the skills and capacity of healthcare professionals through training, mentorship, and modern curriculum updates to ensure quality care delivery across counties."
  },
];

const DevelopmentCard = ({ title, description }) => (
  <div className="bg-white rounded-lg shadow-md p-6 border border-gray-300 transition-colors duration-200 ease-in-out hover:border-green-500">
    <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
  </div>
);

const FutureDevelopments = ({ selectedRegion }) => {
  const filtered = futureDevelopments.filter(
    (item) => selectedRegion === "All Regions" || item.region === selectedRegion
  );

  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center mb-8">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-600 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            {selectedRegion === "All Regions"
              ? "Future Health Developments in Kenya"
              : `Future Health Developments in ${selectedRegion}`}
          </h2>
        </div>
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-4xl mb-12">
          Discover Kenya's vision for a healthier tomorrow. Explore upcoming initiatives and strategic plans to revolutionize our health sector, county by county.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item, index) => (
            <DevelopmentCard key={index} title={item.title} description={item.description} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FutureDevelopments;
