import React from "react";
import HeroSection from "../components/common/HeroSection";
import KenyaSectors from "../components/user/oppurtunities/KenyaSectors";
import InfoSection from "../components/common/InfoSectionFooter";
import { Colors } from "../utils/Data";

const Oppurtunities = () => {
  return (
    <div>
      <HeroSection
        title="Business Opportunities in Kenya"
        subtitle="Unlock unparalleled growth in a land of opportunity, innovation, and strategic advantage."
        buttonText="Explore Opportunities"
        buttonLink="/opportunities"
        bgColor="bg-blue-500"
        textColor="text-white"
      />
      <KenyaSectors />
      <InfoSection
        title="Ready to Invest?"
        description="Our team is ready to provide tailored advice and connect you with the right opportunities. Reach out today to discuss your investment goals."
        buttonText="Contact Admin for Publication"
        buttonColor={Colors.primary}
        bgColor="bg-blue-50"
      />
    </div>
  );
};

export default Oppurtunities;
