import React from 'react'
import HeroSection from "../components/common/HeroSection";
import BusinessGrowthSection from '../components/user/keyOppurtunities/BusinessGrowthSection';
import BusinessDataSection from '../components/user/keyOppurtunities/BusinesDataSection';
import InfoSection from "../components/common/InfoSectionFooter";
import {Colors} from "../utils/Data"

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
      <BusinessDataSection />
      <InfoSection
      title="Why Invest in Kenya"
      description="Kenya stands out as a prime investment destination due to its robust economic growth, strategic geographical location, diversified economy, and a strong commitment to improving the ease of doing business. Benefit from an educated labor force, along with a rapidly developing infrastructure and a vibrant regional market."
      buttonText="Learn more"
      buttonColor={Colors.primary}
      bgColor="bg-blue-50"
    />
    </div>
  )
}

export default KeyOppurtunities