import React from 'react';
import { opportunityData } from '../../../utils/Data';

const OpportunitySection = ({ title, description, imageUrl }) => {
  return (
    <div className="mb-12">
      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-700 leading-relaxed mb-4">{description}</p>
      <img
        src={imageUrl}
        alt={title}
        className="w-full max-h-100 object-cover rounded-lg shadow-md"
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
