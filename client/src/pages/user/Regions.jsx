import React from "react";
import HeroSection from "../../components/common/user/HeroSection";
import MainRegion from "../../components/user/regions/MainRegions";
import InfoSection from "../../components/common/user/InfoSectionFooter";
import { Colors } from "../../utils/Data";

const Regions = () => {
  return (
    <div>
      <HeroSection
        title="Explore Kenya’s Regions"
        subtitle="Discover the diverse landscapes, vibrant cultures, and unique opportunities across Kenya's distinct regions. From bustling cities to serene coastlines and vast savannas, embark on a journey of discovery."
        bgColor="bg-blue-500"
        textColor="text-white"
      />
      <MainRegion />
      <InfoSection
        title="Ready to Explore Regions?"
        description="KYour adventure begins here. Plan your unforgettable journey or
          discover opportunities to make Kenya your home. We're here to guide
          you every step of the way."
        buttonText=" Feel free to contact us"
        buttonColor={Colors.primary}
        bgColor="bg-blue-50"
        buttonLink="/contact-us"
      />
    </div>
  );
};

export default Regions;
