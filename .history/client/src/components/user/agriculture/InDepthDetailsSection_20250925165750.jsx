import React from 'react';

const opportunityData = [
  {
    title: "Investment Process and Requirements",
    description: "The agriculture sector in Nakuru County is experiencing significant growth driven by increasing demand for high-value crops, dairy products, and poultry. Key trends include adoption of modern farming techniques like greenhouse and precision irrigation techniques, and increased investment in post-harvest processing facilities. Organic farming is also gaining traction, offering premium market opportunities.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image"
  },
  {
    title: "Investment Process and Requirements",
    description: "The Kenyan government, through the Ministry of Agriculture, Livestock, Fisheries and Cooperatives, has implemented several policies to aid and investment. These include tax holidays for agri-processing firms, duty exemptions on imported agricultural machinery, and provision of research and development grants. Special economic zones (SEZs) are also being established, offering incentives for these groups.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image"
  },
  {
    title: "Investment Process and Requirements",
    description: "Investing in Nakuru's agriculture sector involves several steps, starting with business registration with the Registrar of Companies, obtaining necessary licenses from the relevant authorities, and complying with land use and environmental regulations. For guidance, detailed guidelines are available from the Kenya Investment Authority (KIA).",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image"
  },
  {
    title: "Investment Process and Requirements",
    description: "Nakuru County boasts numerous agricultural success stories. For instance, 'Green Harvest Farms' saw a 300% increase in yield after adopting greenhouse technology and hydroponics systems. The 'Lakeview Dairy Cooperative', a cooperative run by local farmers, witnessed a 50% increase in milk production in just one year with private investment, now supplying milk products across the region and creating over 500 jobs.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image"
  }
];

const OpportunitySection = ({ title, description, imageUrl }) => {
  return (
    <div className="mb-12">
      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-700 leading-relaxed mb-4">{description}</p>
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-auto rounded-lg shadow-md"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = 'https://placehold.co/800x400/d0f0c0/000000?text=Image+Not+Found';
        }}
      />
    </div>
  );
};

const InDepthDetailsSection = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <h1 className="text-4xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-4">
          In-depth Opportunity Details
        </h1>
        <p className="text-lg md:text-lg text-gray-700 leading-relaxed max-w-4xl mb-12">
          The agriculture sector in Nakuru County is experiencing significant growth driven by increasing demand for high-value crops, dairy products, and poultry. Key trends include adoption of modern farming techniques like greenhouse and precision irrigation techniques, and increased investment in post-harvest processing facilities. Organic farming is also gaining traction, offering premium market opportunities.
        </p>

        {opportunityData.map((item, index) => (
          <OpportunitySection
            key={index}
            title={item.title}
            description={item.description}
            imageUrl={item.imageUrl}
          />
        ))}

      </div>
    </div>
  );
};

export default InDepthDetailsSection;