import React from 'react';

const services = [
  {
    category: "Digitilization",
    title: "E-Citizen Services Expansion",
    description: "Access various government services online, streamlining processes for the Garissa residents.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+1"
  },
  {
    category: "Health",
    title: "Special Public Health Programs",
    description: "New health initiatives focusing on maternal care and child vaccination launched across the county.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+2"
  },
  {
    category: "Community",
    title: "Community Development Projects",
    description: "Funding allocated for sustainable community projects, enhancing local infrastructure and livelihoods.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+3"
  },
  {
    category: "Infrastructure",
    title: "Roads & County Infrastructure Projects",
    description: "Investments in roads, water, and market infrastructure to boost connectivity and cut transport costs.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+4"
  },
  {
    category: "Social Protection",
    title: "Cash Transfer & Social Safety Nets",
    description: "Cash transfers, pensions, and food aid to support vulnerable households and reduce the poverty.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+5"
  },
  {
    category: "Agriculture",
    title: "Agricultural Support & Extension Services",
    description: "Subsidies, training, and market support to help the farmers and boost productivity as well as incomes.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+6"
  }
];

const ServiceCard = ({ category, title, description, imageUrl }) => {
  return (
    <div className="flex flex-col rounded-lg overflow-hidden shadow-lg border border-gray-200">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mb-2">{category}</span>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
          <p className="text-gray-700 leading-relaxed text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
};

const GovServicesSection = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Government Services
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              category={service.category}
              title={service.title}
              description={service.description}
              imageUrl={service.imageUrl}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GovServicesSection;