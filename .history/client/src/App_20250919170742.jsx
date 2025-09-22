import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import '@fortawesome/fontawesome-free/css/all.min.css';

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import InvestInKenya from "./pages/InvestInKenya";
import LiveNews from "./pages/LiveNews";
import ScrollToTop from "./components/layout/ScrollToTop"; // <--- import

function App() {
  return (
    <Router>
      <ScrollToTop /> {/* <--- add this */}
      <Navbar />
      <div className="mt-16 sm:mt-18 md:mt-22 lg:mt-24">  
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/invest-in-kenya" element={<InvestInKenya />} />
          <Route path="/live-news" element={<LiveNews />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
