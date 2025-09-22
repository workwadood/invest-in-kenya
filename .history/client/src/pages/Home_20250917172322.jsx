import HeroSection from "../components/user/homeComponents/HeroSection";
import LatestNewsSection from "../components/user/homeComponents/LatestNewsSection";
import QuickLinksSection from "../components/user/homeComponents/QuickLinksSection";
import UsefullResources from "../components/user/homeComponents/UsefullResourcesSection"

const Home = () => {
  return (
    <>
      <HeroSection />
      <LatestNewsSection/>
      <QuickLinksSection/>
      <UsefullResources/>
     
    </>
  );
};

export default Home;
