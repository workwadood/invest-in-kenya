import React from "react";
import HeroSection from "../../components/common/user/HeroSection";
import KenyaSectors from "../../components/user/oppurtunities/KenyaSectors";
import InfoSection from "../../components/common/user/InfoSectionFooter";
import { Colors } from "../../utils/Data";

const Oppurtunities = () => {
  return (
    <>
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
        buttonText="Contact our Investment Team"
        buttonColor={Colors.primary}
        bgColor="bg-blue-50"
      />
    </>
  );
};

export default Oppurtunities;
