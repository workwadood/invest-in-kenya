import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import HeroSection from "../../components/user/homeComponents/HeroSection";
import LatestNewsSection from "../../components/user/homeComponents/LatestNewsSection";
import UserGeneratedNews from "../../components/user/homeComponents/UserGeneratedNews";
import UserGeneratedArticles from "../../components/user/homeComponents/GeneratedNews";
import QuickLinksSection from "../../components/user/homeComponents/QuickLinksSection";
import UsefullResources from "../../components/user/homeComponents/UsefullResourcesSection";
import InfoSection from "../../components/common/user/InfoSectionFooter";
import { Colors } from "../../utils/Data";
import { FcGoogle } from "react-icons/fc";
import { IoClose } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";
import { fetchCurrentUser } from "../../redux/slices/userSlice";

const API_URL = import.meta.env.VITE_API_URL;

const Home = () => {
  const dispatch = useDispatch();
  const { user, isLoggedOut } = useSelector((state) => state.user);

  const [showGoogleCard, setShowGoogleCard] = useState(false);
  const [triedFetch, setTriedFetch] = useState(false);

  // ⭐ Initialize from localStorage - prevents popup from showing again
  const [hasShownPopup, setHasShownPopup] = useState(() => {
    return localStorage.getItem('hasShownGooglePopup') === 'true';
  });

  // Fetch Google user once
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const isGoogleLogin = searchParams.get("token") || searchParams.get("user");

    if (!user && isGoogleLogin && !triedFetch && !isLoggedOut) {
      dispatch(fetchCurrentUser())
        .unwrap()
        .catch(() => setShowGoogleCard(true));
      setTriedFetch(true);
    }
  }, [user, triedFetch, isLoggedOut, dispatch]);

  // Clean URL after Google login
  useEffect(() => {
    if (
      window.location.search.includes("token") ||
      window.location.search.includes("user")
    ) {
      window.history.replaceState({}, document.title, "/");
    }
  }, []);

  // ⭐ Auto-show popup ONCE - now persists across sessions
  useEffect(() => {
    if (!user && !showGoogleCard && !hasShownPopup) {
      const timer = setTimeout(() => {
        setShowGoogleCard(true);
        setHasShownPopup(true);
        // ⭐ Save to localStorage so it never shows again
        localStorage.setItem('hasShownGooglePopup', 'true');
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [user, showGoogleCard, hasShownPopup]);

  // Hide popup on login
  useEffect(() => {
    if (user && showGoogleCard) {
      setShowGoogleCard(false);
    }
  }, [user, showGoogleCard]);

  const handleGoogleLogin = () => {
    window.location.href = `${API_URL}/api/auth/google?signup=true&redirect=/`;
  };

  // ⭐ Close handler - also persists the choice
  const handleClosePopup = () => {
    setShowGoogleCard(false);
    setHasShownPopup(true);
    localStorage.setItem('hasShownGooglePopup', 'true');
  };

  return (
    <>
      <AnimatePresence>
        {showGoogleCard && !user && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 right-6 z-50 bg-white shadow-2xl rounded-xl p-6 flex flex-col space-y-4 max-w-sm
                 w-[90%] sm:w-[80%] md:max-w-md lg:max-w-sm
                 left-1/2 transform -translate-x-1/2 sm:left-auto sm:translate-x-0"
          >
            <button
              onClick={handleClosePopup}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 transition"
            >
              <IoClose size={24} />
            </button>

            <div className="flex items-center space-x-3">
              <FcGoogle size={32} />
              <h3 className="font-bold text-xl text-gray-900">
                Unlock Exclusive Features
              </h3>
            </div>

            <p className="text-sm text-gray-600">
              Sign in with Google to contribute news, save articles, and
              personalize your feed instantly.
            </p>

            <button
              onClick={handleGoogleLogin}
              style={{ backgroundColor: Colors.primary }}
              className="w-full text-white font-semibold rounded-lg px-4 py-2 flex items-center justify-center hover:brightness-110 transition duration-200 shadow-md"
            >
              <FcGoogle className="mr-3 bg-white p-1 rounded-full" size={24} />
              Continue with Google
            </button>

            <p className="text-xs text-gray-500 text-center mt-2">
              It's quick and secure. No password needed.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PAGE COMPONENTS */}
      <HeroSection />
      <LatestNewsSection />
      <UserGeneratedNews />
      <UserGeneratedArticles />
      <QuickLinksSection />
      <UsefullResources />
      <InfoSection
        title="Why Invest in Kenya"
        description="Kenya stands out as a prime investment destination due to its robust economic growth, strategic geographical location, diversified economy, and a strong commitment to improving the ease of doing business."
        buttonText="Learn more"
        buttonColor={Colors.primary}
        bgColor="bg-blue-50"
        buttonLink="/invest-in-kenya"
      />
    </>
  );
};

export default Home;