import React from 'react'
import HeroSection from "../components/common/HeroSection";
import KenyaSectors from '../components/user/oppurtunities/KenyaSectors';
import InfoSection from "../components/common/InfoSectionFooter";
import {Colors} from "../utils/Data"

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
    </div>
  )
}

export default Oppurtunities