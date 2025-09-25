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
        title="Why Invest in Kenya"
        description="Kenya stands out as a prime investment destination due to its robust economic growth, strategic geographical location, diversified economy, and a strong commitment to improving the ease of doing business. Benefit from an educated labor force, along with a rapidly developing infrastructure and a vibrant regional market."
        buttonText="Learn more"
        buttonColor={Colors.primary}
        bgColor="bg-blue-50"
      />
    </div>
  );
};

export default AboutUs;
