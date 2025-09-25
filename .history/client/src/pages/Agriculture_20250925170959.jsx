import React from "react";
import HeroSection from "../components/common/HeroSection";
import KeyInvestmetSection from "../components/user/agriculture/KeyInvestmetSection";
import InDepthDetailsSection from "../components/user/agriculture/InDepthDetailsSection";
import InfoSection from "../components/common/InfoSectionFooter";
import { Colors } from "../utils/Data";

const Agriculture = () => {
  return (
    <div>
      <HeroSection
        title="Agriculture Sector in Kenya"
        subtitle="Unlock greener futures in Kenya — a land of agricultural innovation, resilience, and growing opportunities in farming."
        bgColor="bg-blue-500"
        textColor="text-white"
      />
      <KeyInvestmetSection />
      <InDepthDetailsSection />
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

export default Agriculture;
