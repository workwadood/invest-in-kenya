import React from "react";
import HeroSection from "../components/common/HeroSection";
import GovServicesSection from "../components/user/government/GovServicesSection";
import GovernmentCategories from "../components/user/government/GovernmentCategories";
import InfoSection from "../components/common/InfoSectionFooter";
import { Colors } from "../utils/Data";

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
      <GovernmentCategories />
      <InfoSection
        title="Why Invest in Kenya"
        description="Kenya stands out as a prime investment destination due to its robust economic growth, strategic geographical location, diversified economy, and a strong commitment to improving the ease of doing business. Benefit from an educated labor force, along with a rapidly developing infrastructure and a vibrant regional market."
        buttonText="Learn more"
        buttonColor={Colors.primary}
        bgColor="bg-blue-50"
      />
    </div>
  );
};

export default GovernmentServices;
