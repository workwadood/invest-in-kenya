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
        title="Publish Your Business News & Updates"
        description="Share your latest business news and important updates with a wider audience. After creating your account, you can easily contact our administration or submit a publication request directly through your dashboard. Our team will review and publish your content, helping you connect with potential partners."
        buttonText="Contact Admin for Publication"
        buttonColor={Colors.primary}
        bgColor="bg-blue-50"
      />
    </div>
  );
};

export default Oppurtunities;
