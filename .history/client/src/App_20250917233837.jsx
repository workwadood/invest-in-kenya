import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import '@fortawesome/fontawesome-free/css/all.min.css';

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";


function App() {
  return (
    <Router>
      <Navbar />

      <div className="mt-16 sm:mt-18 md:mt-22 lg:mt-24">  
        <Routes>
          <Route path="/" element={<Home />} />
        
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
