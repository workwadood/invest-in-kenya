import React from "react";
import HeroSection from "../../components/common/user/HeroSection";
import GovServicesSection from "../../components/user/government/GovServicesSection";
import GovernmentCategories from "../../components/user/government/GovernmentCategories";
import InfoSection from "../../components/common/user/InfoSectionFooter";
import { Colors } from "../../utils/Data";

const GovernmentServices = () => {
  return (
    <>
      <HeroSection
        title="Government Services for Investors"
        subtitle="Navigate Kenya’s business landscape with ease. Our comprehensive government services are designed to streamline your investment journey, ensuring efficiency, transparency, and support at every step."
        bgColor="bg-blue-500"
        textColor="text-white"
      />
      <GovServicesSection />
      <GovernmentCategories />
      <InfoSection
        title="Ready to Explore Kenya?"
        description="Your adventure begins here. Plan your unforgettable journey or discover opportunities to make Kenya your home. We're here to guide you every step of the way."
        buttonText="Learn more"
        buttonColor={Colors.primary}
        bgColor="bg-blue-50"
      />
    </>
  );
};

export default GovernmentServices;
