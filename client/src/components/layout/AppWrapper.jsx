import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";
import "@fortawesome/fontawesome-free/css/all.min.css";

import Navbar from "../common/user/Navbar";
import Footer from "../common/user/Footer";
import ScrollToTop from "../common/user/ScrollToTop";

import Login from "../../pages/auth/Login";
import Signup from "../../pages/auth/Signup";

import Home from "../../pages/user/Home";
import InvestInKenya from "../../pages/user/InvestInKenya";
import LiveNews from "../../pages/user/LiveNews";
import AboutUs from "../../pages/user/AboutUs";
import TermOfUse from "../../pages/user/TermOfUse";
import PrivacyPolicy from "../../pages/user/PrivacyPolicy";

import Regions from "../../pages/user/Regions";
import RegionDetail from "../../pages/user/RegionDetail";
import CountyInfoPage from "../../pages/user/CountyInfoPage";

import ContactUs from "../../pages/user/ContactUs";
import Oppurtunities from "../../pages/user/Oppurtunities";
import KeyOppurtunities from "../../pages/user/KeyOppurtunities";
import Education from "../../pages/user/Education";
import Health from "../../pages/user/Health";
import Agriculture from "../../pages/user/Agriculture";
import Tourism from "../../pages/user/Tourism";
import GovernmentServices from "../../pages/user/GovernmentServices";
import SupportPage from "../../pages/user/Support";
import FAQPage from "../../pages/user/FAQ";
import Disclaimer from "../../pages/user/Disclaimer";
import PartnershipsPage from "../../pages/user/Partnerships";
import UsefulLinksPage from "../../pages/user/UsefulLinksPage";
import AuthSuccess from "../../components/common/user/AuthSuccess";
import ForgotPassword from "../../pages/auth/ForgotPassword";
import VerifyOtp from "../../pages/auth/VerifyOtp";
import ResetPassword from "../../pages/auth/ResetPassword";
import LiveNewsPage from "../../components/user/homeComponents/LiveNewsPage";
import AllBusinessPromotions from "../../components/user/homeComponents/AllBusinessPromotions";
import AllUserNews from "../../components/user/homeComponents/AllUserNews";
import NewsDetail from "../../components/common/user/NewsDetail";

import UserDashboard from "../../pages/dashboard/UserDashboard";
import AdminDashboard from "../../pages/dashboard/AdminDashboard";
import { fetchCurrentUser } from "../../redux/slices/userSlice";
import PaymentSuccess from "../../components/common/dashboard/PaymentSuccess";
import GoogleCallbackHandler from "../layout/GoogleCallbackHandler";

const AppWrapper = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  // ⭐ Fetch user from backend if token exists but Redux state is empty
  useEffect(() => {
    const token = Cookies.get("accessToken");
    
    // Only fetch if we have a token but no user in Redux
    if (token && !user) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch, user]);

  // Keep localStorage in sync (optional - for persistence across tabs)
  useEffect(() => {
    if (user) {
      localStorage.setItem("userData", JSON.stringify(user));
    } else {
      localStorage.removeItem("userData");
    }
  }, [user]);

  const hideLayout =
    location.pathname === "/user-dashboard" ||
    location.pathname === "/admin-dashboard" ||
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/forgot-password" ||
    location.pathname === "/verify-otp" ||
    location.pathname === "/reset-password";

  const isHomePage = location.pathname === "/";

  return (
    <>
      <ScrollToTop />
      {!hideLayout && <Navbar />}
      <div
        className={
          !hideLayout && !isHomePage ? "mt-16 sm:mt-18 md:mt-22 lg:mt-24" : ""
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/invest-in-kenya" element={<InvestInKenya />} />
          <Route path="/live-news" element={<LiveNews />} />
          <Route path="/livePage" element={<LiveNewsPage />} />
          <Route path="/All-user-news" element={<AllUserNews />} />
          <Route
            path="/business-promotions"
            element={<AllBusinessPromotions />}
          />

          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/terms-of-use" element={<TermOfUse />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/faqs" element={<FAQPage />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/partnerships" element={<PartnershipsPage />} />
          <Route path="/useful-links" element={<UsefulLinksPage />} />

          <Route path="/regions" element={<Regions />} />
          <Route path="/regions/:id" element={<RegionDetail />} />
          <Route
            path="/regions/:regionId/counties/:countyName"
            element={<CountyInfoPage />}
          />

          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/opportunities" element={<Oppurtunities />} />
          <Route path="/key-opportunities" element={<KeyOppurtunities />} />
          <Route path="/education" element={<Education />} />
          <Route path="/health" element={<Health />} />
          <Route path="/agriculture" element={<Agriculture />} />
          <Route path="/tourism" element={<Tourism />} />
          <Route path="/government-services" element={<GovernmentServices />} />
          <Route path="/auth/success" element={<AuthSuccess />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/google/callback" element={<GoogleCallbackHandler />} />

          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
      {!hideLayout && <Footer />}
    </>
  );
};

export default AppWrapper;