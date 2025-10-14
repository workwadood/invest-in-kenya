import React, { useState } from "react";
import HeroSection from "../../components/common/user/HeroSection";
import HealthcareSection from "../../components/user/health/HealthcareSection";
import HospitalsSection from "../../components/user/health/HospitalsSection";
import LatestHealthSection from "../../components/user/health/LatestHealthSection";
import FutureDevelopments from "../../components/user/health/FutureDevelopments";

const Health = () => {
  const [selectedRegion, setSelectedRegion] = useState("All Regions");

  return (
    <>
      <HeroSection
        title="Health in Kenya"
        subtitle="Unlock healthier futures in Kenya — a land of medical innovation, resilience, and growing opportunities in healthcare."
        bgColor="bg-blue-500"
        textColor="text-white"
      />
      <HealthcareSection
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
      />
      <HospitalsSection selectedRegion={selectedRegion} />
      <LatestHealthSection />
      <FutureDevelopments />
    </>
  );
};

export default Health;
