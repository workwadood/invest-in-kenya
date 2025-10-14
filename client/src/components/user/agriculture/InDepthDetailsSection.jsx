import React from "react";
import { opportunityData } from "../../../utils/Data";
import OpportunitySection from "./OpportunitySection";

const InDepthDetailsSection = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-4">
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
