import React, { useState } from "react";
import HeroSection from "../../components/common/user/HeroSection";
import EducationHeader from "../../components/user/education/EducationHeader";
import KeyEducationSection from "../../components/user/education/KeyEducationSection";
import EducationInstitutions from "../../components/user/education/EducationInstitutions";
import GovernmentInitiativeSection from "../../components/user/education/GovernmentInitiativeSection";

const Education = () => {
  const [selectedRegion, setSelectedRegion] = useState("All Regions");

  return (
    <>
      <HeroSection
        title="Education in Kenya"
        subtitle="Unlock unparalleled growth in Kenya — a land of learning, innovation, and limitless educational opportunities."
        bgColor="bg-blue-500"
        textColor="text-white"
      />

      <EducationHeader
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
      />
      <KeyEducationSection selectedRegion={selectedRegion} />
      <EducationInstitutions selectedRegion={selectedRegion} />
      <GovernmentInitiativeSection />
    </>
  );
};

export default Education;
