import React from 'react'
import HeroSection from "../components/common/HeroSection";
import BusinessGrowthSection from '../components/user/keyOppurtunities/BusinessGrowthSection';

const KeyOppurtunities = () => {
  return (
    <div>
         <HeroSection
        title="Establishing Your Business in Kenya"
        subtitle="UA comprehensive guide to legal forms, taxation, incentives, financing, labor laws, infrastructure, and research for entrepreneurs and investors in Kenya. Navigate through key business aspects to ensure a successful venture."
        bgColor="bg-blue-500"
        textColor="text-white"
      />
      <BusinessGrowthSection />
    </div>
  )
}

export default KeyOppurtunities