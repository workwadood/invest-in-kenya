import React from "react";
import HeroSection from "../../components/common/user/HeroSection";
import CulturalTourism from "../../components/user/tourism/CultureTourism";
import TourismFaqSection from "../../components/user/tourism/TourismFaqSection";
import InfoSection from "../../components/common/user/InfoSectionFooter";
import { Colors } from "../../utils/Data";

const Tourism = () => {
  return (
    <div>
      <HeroSection
        title="Unveiling Kenya's Splendor"
        subtitle="Explore the vibrant culture, breathtaking landscapes, and exciting lifestyle that await you. Your journey into the heart of Africa starts here."
        bgColor="bg-blue-500"
        textColor="text-white"
      />
      <CulturalTourism />
      <TourismFaqSection />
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

export default Tourism;
