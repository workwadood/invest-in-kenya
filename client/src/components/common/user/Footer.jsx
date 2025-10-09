// Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Colors } from "../../../utils/Data";

const Footer = () => {
  return (
    <footer
      style={{
        background: `linear-gradient(to bottom, #b54737 5%, #3e603e 90%)`,
      }}
      className="text-white px-4 py-8 md:px-8 md:py-16"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Logo + Social Media */}
          <div className="col-span-1 sm:col-span-2 md:col-span-1">
            <div className="text-2xl md:text-3xl font-semibold mb-6">
              INVEST
              <br />
              in Kenya
            </div>
            <div className="flex space-x-4 text-xl -ml-2 sm:flex md:hidden lg:flex">
              <a href="#" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" aria-label="Website">
                <i className="fa-solid fa-earth-americas"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/live-news">News</Link>
              </li>
              <li>
                <Link to="/opportunities">Business</Link>
              </li>
              <li>
                <Link to="/education">Education</Link>
              </li>
              <li>
                <Link to="/health">Health</Link>
              </li>
              <li>
                <Link to="/regions">Regions</Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>
                <Link to="/government-services">Government Services</Link>
              </li>
              <li>
                <Link to="/invest-in-kenya">Invest in Kenya</Link>
              </li>
              <li>
                <Link to="/useful-links">Useful Links</Link>
              </li>
              <li>
                <Link to="/faqs">FAQs</Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms-of-use">Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/disclaimer">Disclaimer</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>
                <Link to="/contact-us">General Inquiries</Link>
              </li>
              <li>
                <Link to="/support">Support</Link>
              </li>
              <li>
                <Link to="/partnerships">Partnerships</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-400 pt-6 text-center text-xs sm:text-sm text-gray-200 mt-8">
          © 2025 Invest in Kenya. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
