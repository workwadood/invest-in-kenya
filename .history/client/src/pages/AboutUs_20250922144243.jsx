import React from 'react'
import AboutHeader from '../components/user/aboutUsComponent/AboutHeader'
import CommitmentsSection from '../components/user/aboutUsComponent/CommitmentsSection'
import FocusArea from '../components/user/aboutUsComponent/FocusAreaSection'
import WhyPartner from '../components/user/aboutUsComponent/WhyPartnerSection'


const AboutUs = () => {
  return (
    <div>
        <AboutHeader />
        <CommitmentsSection />
        <FocusArea />
        <WhyPartner />
    </div>
  )
}

export default AboutUs