import React from "react";
import HeroSection from "../components/common/HeroSection";
import MainRegion from "../components/user/regions/MainRegions"
import InfoSection from "../components/common/InfoSectionFooter";
import {Colors} from "../utils/Data"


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
        <ReadyToExplore />
    </div>
  );
};

export default Regions;
