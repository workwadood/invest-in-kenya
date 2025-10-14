import React from "react";
import HeroSection from "../../components/common/user/HeroSection";
import UseContentSection from "../../components/user/termOfUse/UseContentSection";
import UserConduct from "../../components/user/termOfUse/UserConduct";
import PrivacyPolicy from "../../components/user/termOfUse/PrivacyPolicy";
import ThirdPartyLinks from "../../components/user/termOfUse/ThirdPartyLinks";
import TermsOfUseChanges from "../../components/user/termOfUse/TermsOfUseChanges";
import Disclaimer from "../../components/user/termOfUse/Disclaimer";
import ContactUs from "../../components/user/termOfUse/ContactUsSection";

const TermOfUse = () => {
  return (
    <div>
      <HeroSection
        title="Terms of Use"
        subtitle="Welcome to Invest in Kenya. These Terms of Use govern your access to and use of our website and services. By accessing or using our platform, you agree to be bound by these terms and conditions, as well as our Privacy Policy."
        bgColor="bg-blue-500"
        textColor="text-white"
      />
      <UseContentSection />
      <UserConduct />
      <PrivacyPolicy />
      <ThirdPartyLinks />
      <TermsOfUseChanges />
      <Disclaimer />
      <ContactUs />
    </div>
  );
};

export default TermOfUse;
