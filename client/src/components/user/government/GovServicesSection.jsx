import React from "react";
import { Govservices } from "../../../utils/Data";
import ServiceCard from "../../cards/user/ServiceCard";

const GovServicesSection = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
            Government Services
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Govservices.map((service, index) => (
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
