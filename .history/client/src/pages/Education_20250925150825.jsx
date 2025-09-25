import React, { useState } from 'react';
import HeroSection from "../components/common/HeroSection";
import EducationHeader from '../components/user/education/EducationHeader';
import KeyEducationSection from '../components/user/education/KeyEducationSection';
import EducationInstitutions from '../components/user/education/EducationInstitutions';

const Education = () => {
  const [selectedRegion, setSelectedRegion] = useState("All Regions"); // shared state

  return (
    <div>
      <HeroSection
        title="Education in Kenya"
        subtitle="Unlock unparalleled growth in a land of opportunity, innovation, and strategic advantage."
        bgColor="bg-blue-500"
        textColor="text-white"
      />

      {/* Pass state & setter as props */}
      <EducationHeader selectedRegion={selectedRegion} setSelectedRegion={setSelectedRegion} />
      <KeyEducationSection selectedRegion={selectedRegion} />
        <EducationInstitutions />
    </div>
  )
}

export default Education;
