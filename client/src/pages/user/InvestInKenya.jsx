import React from "react";
import HeroSection from "../../components/common/user/HeroSection";
import InfoSection from "../../components/user/investInKenyaComponent/InfoSection";
import KenyaCardsSection from "../../components/user/investInKenyaComponent/KenyaCardsSection";
import LatestInvestmentNewsSection from "../../components/user/investInKenyaComponent/LatestInvestmentNewsSection";
import WhyKenyaSection from "../../components/user/investInKenyaComponent/WhyKenyaSection";

const InvestInKenya = () => {
  return (
    <>
      <HeroSection
        title="Invest in Kenya"
        subtitle="Unlock unparalleled growth in a land of opportunity, innovation, and strategic advantage."
        buttonText="Explore Opportunities"
        buttonLink="/opportunities"
        bgColor="bg-blue-500"
        textColor="text-white"
      />
      <InfoSection />
      <KenyaCardsSection />
      <LatestInvestmentNewsSection />
      <WhyKenyaSection />
    </>
  );
};

export default InvestInKenya;
