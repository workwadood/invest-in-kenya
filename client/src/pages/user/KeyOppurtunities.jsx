import React, { useState } from "react";
import HeroSection from "../../components/common/user/HeroSection";
import BusinessGrowthSection from "../../components/user/keyOppurtunities/BusinessGrowthSection";
import BusinessDataSection from "../../components/user/keyOppurtunities/BusinesDataSection";
import InfoSection from "../../components/common/user/InfoSectionFooter";
import { Colors } from "../../utils/Data";

const KeyOppurtunities = () => {
  const [selectedRegion, setSelectedRegion] = useState("All Regions");

  return (
    <>
      <HeroSection
        title="Establishing Your Business in Kenya"
        subtitle="A comprehensive guide to legal forms, taxation, incentives, financing, labor laws, infrastructure, and research for entrepreneurs and investors in Kenya."
        bgColor="bg-blue-500"
        textColor="text-white"
      />
      <BusinessGrowthSection
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
      />
      <BusinessDataSection selectedRegion={selectedRegion} />
      <InfoSection
        title="Publish Your Business News & Updates"
        description="Share your latest business news and important updates with a wider audience..."
        buttonText="Contact Admin for Publication"
        buttonColor={Colors.primary}
        bgColor="bg-blue-50"
        buttonLink="/contact-us"
      />
    </>
  );
};

export default KeyOppurtunities;
