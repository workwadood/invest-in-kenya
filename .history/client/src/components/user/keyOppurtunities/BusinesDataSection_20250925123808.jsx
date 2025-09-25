import React from 'react';

// Reusable Card Component
const InfoCard = ({ title, description, link }) => {
  return (
    <div className="rounded-lg shadow-md border border-green-400 p-6 flex flex-col items-start space-y-4">
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      <a href={link} className="text-blue-500 hover:underline text-sm font-medium">Read More &rarr;</a>
    </div>
  );
};

// Main Component to render all sections
const BusinessDataSection = () => {
  const sections = [
    {
      title: 'Legal Forms & Registration',
      cards: [
        {
          title: 'Company Registration & Bookings',
          description: 'Understand process, requirements, and legal obligations for registering a company in Kenya.',
          link: '#',
        },
        {
          title: 'Business Permits & Licenses',
          description: 'Understand process, requirements, and legal obligations for registering a company in Kenya.',
          link: '#',
        },
        {
          title: 'Intellectual Property Rights',
          description: 'Protect your innovations and brand with comprehensive information on patents, trademarks, copyrights.',
          link: '#',
        },
      ],
    },
    {
      title: 'Taxation & Compliance',
      cards: [
        {
          title: 'Corporate Tax',
          description: 'Learn about corporate tax rates, compliance, and filing procedures for businesses.',
          link: '#',
        },
        {
          title: 'Value Added Tax (VAT)',
          description: 'Detailed information on VAT registration thresholds and reporting requirements in Kenya.',
          link: '#',
        },
        {
          title: 'Payroll Taxes (PAYE)',
          description: 'Understand PAYE and other payroll contributions, ensuring compliance with Kenyan law.',
          link: '#',
        },
      ],
    },
    {
      title: 'Financing & Capital',
      cards: [
        {
          title: 'Local Banks & Credit',
          description: 'Detailed guide to banking, corporate accounts, and credit application procedures for businesses.',
          link: '#',
        },
        {
          title: 'Venture Capital & PE',
          description: 'Explore the private equity and venture capital landscape for startups and expanding businesses.',
          link: '#',
        },
        {
          title: 'Government Funding',
          description: 'Discover the government resources and funding opportunities available for SMEs and strategic projects.',
          link: '#',
        },
      ],
    },
    {
      title: 'Investment Incentives',
      cards: [
        {
          title: 'Special Economic Zones',
          description: 'Explore the benefits and opportunities for businesses within the designated Special Economic Zones.',
          link: '#',
        },
        {
          title: 'Investment Allowances',
          description: 'Learn about various tax allowances and incentives designed to encourage investment in key sectors.',
          link: '#',
        },
        {
          title: 'Export Promotion Schemes',
          description: 'Discover programs and incentives designed to promote exports from Kenyan businesses and industries.',
          link: '#',
        },
      ],
    },
    {
      title: 'Labor Laws & Employment',
      cards: [
        {
          title: 'Employment Contracts',
          description: 'Understand the legal requirements and best practices for drafting employment contracts in Kenya.',
          link: '#',
        },
        {
          title: 'Minimum Wage & Benefits',
          description: 'Details on minimum wage, mandatory government benefits, and employee welfare provisions.',
          link: '#',
        },
        {
          title: 'Export Promotion Schemes',
          description: 'Discover programs and incentives designed to promote exports from Kenyan businesses and industries.',
          link: '#',
        },
      ],
    },
    {
      title: 'Research & Innovation',
      cards: [
        {
          title: 'Market Research Reports',
          description: 'Access to key market trends, consumer insights, and business viability studies.',
          link: '#',
        },
        {
          title: 'Economic Outlook & Forecasts',
          description: 'Stay informed with macroeconomic indicators, future trends, and expert predictions on the economy.',
          link: '#',
        },
        {
          title: 'Innovation Ecosystem',
          description: 'Explore Kenya’s vibrant innovation ecosystem and its support services for entrepreneurs.',
          link: '#',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        {sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-8">
              {section.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.cards.map((card, cardIndex) => (
                <InfoCard
                  key={cardIndex}
                  title={card.title}
                  description={card.description}
                  link={card.link}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BusinessDataSection;
