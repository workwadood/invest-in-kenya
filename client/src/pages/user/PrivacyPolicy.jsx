import React from "react";
import HeroSection from "../../components/common/user/HeroSection";
import PrivacyPolicyContent from "../../components/user/privacyPolicy/PrivacyPolicyContent";
import PrivacyPolicyMulti from "../../components/user/privacyPolicy/PrivacyPolicyMulti";

const PrivacyPolicy = () => {
  return (
    <>
      <HeroSection
        title="Privacy Policy"
        subtitle="This Privacy Policy explains how we collect, use, and protect your personal information when you access or use our website and services. By using our platform, you agree to the practices described in this policy."
        bgColor="bg-blue-500"
        textColor="text-white"
      />
      <PrivacyPolicyContent />
      <PrivacyPolicyMulti />
    </>
  );
};

export default PrivacyPolicy;
