import React from "react";
import { useParams } from "react-router-dom";
import { RegionsCardData } from "../../utils/Data";
import HeroSection from "../../components/common/user/HeroSection";
import RegionCounties from "../../components/user/regions/RegionCounties";
import InfoSection from "../../components/common/user/InfoSectionFooter";
import { Colors } from "../../utils/Data";

const RegionDetail = () => {
  const { id } = useParams();
  const region = RegionsCardData.find((r) => r.id === id);

  if (!region) {
    return <div className="p-8 text-center text-red-600">Region not found</div>;
  }

  return (
    <>
      <HeroSection
        title={region.title}
        subtitle="Navigate Kenya’s business landscape with ease. Our comprehensive government services are designed to streamline your investment journey, ensuring efficiency, transparency, and support at every step."
      />

      {/* Counties Section */}
      <RegionCounties region={region} />
      <InfoSection
        title="Ready to Explore Regions?"
        description="Your adventure begins here. Plan your unforgettable journey or discover opportunities to make Kenya your home. We're here to guide you every step of the way."
        buttonText="Learn more"
        buttonColor={Colors.primary}
        bgColor="bg-blue-50"
        buttonLink="/regions"
      />
    </>
  );
};

export default RegionDetail;
