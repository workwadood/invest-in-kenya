import HeroSection from "../components/user/homeComponents/HeroSection";
import LatestNewsSection from "../components/user/homeComponents/LatestNewsSection";
import UserGeneratedNews from "../components/user/homeComponents/UsergeneratedNews";
import QuickLinksSection from "../components/user/homeComponents/QuickLinksSection";
import UsefullResources from "../components/user/homeComponents/UsefullResourcesSection"
import InfoSection from "../components/common/InfoSectionFooter";
import {Colors} from "../utils/Data"

const Home = () => {
  return (
    <>
      <HeroSection />
      <LatestNewsSection/>
      <UserGeneratedNews/>
      <QuickLinksSection/>
      <UsefullResources/>
      <InfoSection
      title="Why Invest in Kenya"
      description="Kenya stands out as a prime investment destination due to its robust economic growth, strategic geographical location, diversified economy, and a strong commitment to improving the ease of doing business. Benefit from an educated labor force, along with a rapidly developing infrastructure and a vibrant regional market."
      buttonText="Learn more"
      buttonColor={Colors.primary}
      bgColor="bg-blue-50"
    />
     <InfoSection
  title="Why Invest in Kenya"
  description="Kenya stands out as a prime investment destination due to its robust economic growth, strategic geographical location, diversified economy, and a strong commitment to improving the ease of doing business. Benefit from an educated labor force, along with a rapidly developing infrastructure and a vibrant regional market."
  buttonText="Learn more"
  buttonColor={Colors.primary}
  bgColor="bg-blue-50"
  buttonLink="/invest-in-kenya"   // ✅ now dynamic
/>

    </>
  );
};

export default Home;
