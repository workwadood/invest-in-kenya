import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Home from "./pages/Home";
import InvestInKenya from "./pages/InvestInKenya";
import LiveNews from "./pages/LiveNews";
import AboutUs from "./pages/AboutUs";
import TermOfUse from "./pages/TermOfUse";
import PrivacyPolicy from "./pages/PrivacyPolicy";

import Regions from "./pages/Regions";
import RegionDetail from "./pages/RegionDetail";
import CountyInfoPage from "./pages/CountyInfoPage";

import ContactUs from "./pages/ContactUs";
import Oppurtunities from "./pages/Oppurtunities";
import KeyOppurtunities from "./pages/KeyOppurtunities";
import Education from "./pages/Education";
import Health from "./pages/Health";
import Agriculture from "./pages/Agriculture";
import Tourism from "./pages/Tourism";
import GovernmentServices from "./pages/GovernmentServices";
import SupportPage from "./components/layout/Support";
import FAQPage from "./components/layout/FAQ";
import Disclaimer from "./components/layout/Disclaimer";
import PartnershipsPage from "./components/layout/Partnerships";
import UsefulLinksPage from "./components/layout/UsefulLinksPage";
import UserDashboard from "./pages/dashboard/user/UserDashboard";
import AdminDashboard from "./pages/dashboard/admin/AdminDashboard";

function AppWrapper() {
  const location = useLocation();

  const hideLayout =
    location.pathname === "/user-dashboard" ||
    location.pathname === "/admin-dashboard";

  const isHomePage = location.pathname === "/";

  return (
    <>
      <ScrollToTop />
      {!hideLayout && <Navbar />}
      <div
        className={
          !hideLayout && !isHomePage
            ? "mt-16 sm:mt-18 md:mt-22 lg:mt-24"
            : ""
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/invest-in-kenya" element={<InvestInKenya />} />
          <Route path="/live-news" element={<LiveNews />} />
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

          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
      {!hideLayout && <Footer />}
    </>
  );
}


function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;
