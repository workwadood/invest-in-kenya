import React from "react";
import HeroSection from "../components/common/HeroSection";
import GovServicesSection from "../components/user/government/GovServicesSection";

const GovernmentServices = () => {
  return (
    <div>
      <HeroSection
        title="Government Services for Investors"
        subtitle="Navigate Kenya’s business landscape with ease. Our comprehensive government services are designed to streamline your investment journey, ensuring efficiency, transparency, and support at every step."
        bgColor="bg-blue-500"
        textColor="text-white"
      />
        <GovServicesSection />
    </div>
  );
};

export default GovernmentServices;
