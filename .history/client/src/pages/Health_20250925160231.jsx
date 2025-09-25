import React, { useState } from "react";
import HeroSection from "../components/common/HeroSection";
import HealthcareSection from "../components/user/health/HealthcareSection";
import HospitalsSection from "../components/user/health/HospitalsSection";

const Health = () => {
  // ✅ manage region state here
  const [selectedRegion, setSelectedRegion] = useState("All Regions");

  return (
    <div>
      {/* Hero */}
      <HeroSection
        title="Health in Kenya"
        subtitle="Unlock healthier futures in Kenya — a land of medical innovation, resilience, and growing opportunities in healthcare."
        bgColor="bg-blue-500"
        textColor="text-white"
      />

      {/* Healthcare Section with region filter */}
      <HealthcareSection
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
      />
        {/* Hospitals Section */}
        <HospitalsSection selectedRegion={selectedRegion} />
    </div>
  );
};

export default Health;
