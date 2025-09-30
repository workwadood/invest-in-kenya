import React from 'react'
import HeroSection from "../components/common/HeroSection";
import CulturalTourism from "../components/user/tourism/CultureTourism";
import TourismFaqSection from '../components/user/tourism/TourismFaqSection';
import InfoSection from "../components/common/InfoSectionFooter";
import {Colors} from "../utils/Data"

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
    </div>
  )
}

export default Tourism