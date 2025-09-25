import React from 'react'
import HeroSection from "../components/common/HeroSection";
import EducationHeader from '../components/user/education/EducationHeader';

const Education = () => {
  return (
    <div>
         <HeroSection
        title="Education in Kenya"
        subtitle="Unlock unparalleled growth in a land of opportunity, innovation, and strategic advantage."
        bgColor="bg-blue-500"
        textColor="text-white"
      />
        <EducationHeader />
    </div>
  )
}

export default Education