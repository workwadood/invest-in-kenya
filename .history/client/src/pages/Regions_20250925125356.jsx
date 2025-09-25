import React from "react";
import HeroSection from "../components/common/HeroSection";
import MainRegion from "../components/user/regions/MainRegions";
import InfoSection from "../components/common/InfoSectionFooter";
import { Colors } from "../utils/Data";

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
        description="Kenya stands out as a prime investment destination due to its robust economic growth, strategic geographical location, diversified economy, and a strong commitment to improving the ease of doing business. Benefit from an educated labor force, along with a rapidly developing infrastructure and a vibrant regional market."
        buttonText="Learn more"
        buttonColor={Colors.primary}
        bgColor="bg-blue-50"
      />
    </div>
  );
};

export default Regions;
