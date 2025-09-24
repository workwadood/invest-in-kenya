import HeroSection from "../components/user/homeComponents/HeroSection";
import LatestNewsSection from "../components/user/homeComponents/LatestNewsSection";
import UserGeneratedNews from "../components/user/homeComponents/UsergeneratedNews";
import QuickLinksSection from "../components/user/homeComponents/QuickLinksSection";
import UsefullResources from "../components/user/homeComponents/UsefullResourcesSection"
import WhyInvestInKenya from "../components/user/homeComponents/WhyInvestInKenyaSection";

const Home = () => {
  return (
    <>
      <HeroSection />
      <LatestNewsSection/>
      <UserGeneratedNews/>
      <QuickLinksSection/>
      <UsefullResources/>
      <WhyInvestInKenya/>
     
    </>
  );
};

export default Home;
