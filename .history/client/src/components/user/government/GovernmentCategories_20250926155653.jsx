import React from 'react';

const categoriesData = [
  {
    title: "Business Registration & Setup",
    items: [
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm4-12.5a.5.5 0 100-1 .5.5 0 000 1zM11 9h2v8h-2V9zm-4 0h2v8H7V9zm8 0h2v8h-2V9z"></path>
          </svg>
        ),
        title: "Company Incorporation",
        description: "Register your company quickly and efficiently online."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Business Permits & Licenses",
        description: "Access all necessary permits for legal operation."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Tax Registration (PIN/VAT)",
        description: "Guidance on obtaining your Personal Identification Number."
      }
    ]
  },
  {
    title: "Land & Property Services",
    items: [
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Land Title Acquisition",
        description: "Assistance with securing land titles and ownership verification."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Property Zoning Information",
        description: "Access zoning regulations for industrial, commercial, and residential use."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Construction Permits",
        description: "Obtain permits for new construction or development projects."
      }
    ]
  },
  {
    title: "Investment Facilitation",
    items: [
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Investor Handholding Services",
        description: "Personalized guidance from project inception to operational launch."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Sector-Specific Opportunities",
        description: "Insights into high-growth sectors aligned with government priorities."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Dispute Resolution Mechanisms",
        description: "Fair and efficient processes for resolving business disputes."
      }
    ]
  },
  {
    title: "Regional & Local Support",
    items: [
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "County-Specific Incentives",
        description: "Explore unique investment incentives offered by various counties."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Local Workforce Development",
        description: "Connect with local talent pools and training programs."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Infrastructure Development Plans",
        description: "Information on regional infrastructure projects impacting your investment."
      }
    ]
  }
];

const GovernmentCategories = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-12">
          Key Government Service Categories
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categoriesData.map((category, index) => (
            <div key={index} className="rounded-lg border border-gray-200 p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{category.title}</h2>
              <div className="space-y-6">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-700">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GovernmentCategories;