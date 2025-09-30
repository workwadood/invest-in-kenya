import React from "react";
import AboutHeader from "../components/user/aboutUsComponent/AboutHeader";
import CommitmentsSection from "../components/user/aboutUsComponent/CommitmentsSection";
import FocusArea from "../components/user/aboutUsComponent/FocusAreaSection";
import WhyPartner from "../components/user/aboutUsComponent/WhyPartnerSection";
// import ReadyToInvest from '../components/user/aboutUsComponent/ReadyToInvestSection'
import InfoSection from "../components/common/InfoSectionFooter";
import { Colors } from "../utils/Data";

const AboutUs = () => {
  return (
    <div>
      <AboutHeader />
      <CommitmentsSection />
      <FocusArea />
      <WhyPartner />
      <InfoSection
        title="Ready to Invest?"
        description="Our team is ready to provide tailored advice and connect you with the right opportunities.
          Reach out today to discuss your investment goals."
        buttonText="Contact our Investment Team"
        buttonColor={Colors.primary}
        bgColor="bg-blue-50"
        buttonLink="/invest-in-kenya" 
      />
    </div>
  );
};

export default AboutUs;
