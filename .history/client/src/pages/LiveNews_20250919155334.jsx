import React from 'react'
import HeroSection from "../components/common/HeroSection";
import MainSection from '../components/user/liveNews/MainSection';


const LiveNews = () => {
  return (
    <div> 
        <HeroSection
    title="Live News and Updated"
    subtitle="Stay Informed with the most recent news, economic developments and investment insights from across all of Kenya's regions and countries."
    buttonText="Explore Opportunities"
    buttonLink="/opportunities"
    bgColor="bg-blue-500"
    textColor="text-white"
  />
        <MainSection />
  
  </div>
  )
}

export default LiveNews