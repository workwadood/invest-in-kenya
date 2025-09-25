import React from 'react'
import HeroSection from "../components/common/HeroSection";
import KeyInvestmetSection from '../components/user/agriculture/KeyInvestmetSection';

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
    </div>
  )
}

export default Agriculture