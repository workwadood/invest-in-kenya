import React from 'react'
import HeroSection from "../components/common/HeroSection";
import HealthcareSection from '../components/user/health/HealthcareSection';

const Health = () => {
  return (
    <div>
         <HeroSection
        title="Health in Kenya"
        subtitle="Unlock healthier futures in Kenya — a land of medical innovation, resilience, and growing opportunities in healthcare."
        bgColor="bg-blue-500"
        textColor="text-white"
      />
        <HealthcareSection />
    </div>
  )
}

export default Health