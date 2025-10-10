import React from "react";
import { Link } from "react-router-dom";
import { Colors } from "../../../utils/Data";
import logo from "../../../assets/logo/LOGO.png";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaGlobeAmericas,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      style={{ backgroundColor: "#F9F9F9" }}
      className="text-gray-800 px-4 md:px-8 py-8 md:py-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Logo + Social Media */}
          <div className="col-span-1 sm:col-span-2 md:col-span-1 flex flex-col items-start">
            <Link to="/" className="mb-6">
              <img
                src={logo}
                alt="Invest in Kenya Logo"
                className="h-16 md:h-20 lg:h-24 w-auto"
              />
            </Link>
            <div className="flex space-x-4 text-xl text-gray-800">
              <a
                href="#"
                aria-label="Facebook"
                className="hover:text-blue-600 transition"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-pink-500 transition"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="hover:text-blue-700 transition"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="hover:text-blue-400 transition"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                aria-label="Website"
                className="hover:text-green-600 transition"
              >
                <FaGlobeAmericas />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>
                <Link to="/" className="hover:text-primary transition">
                  {/* Colors.primary */}Home
                </Link>
              </li>
              <li>
                <Link to="/live-news" className="hover:text-primary transition">
                  News
                </Link>
              </li>
              <li>
                <Link
                  to="/opportunities"
                  className="hover:text-primary transition"
                >
                  Business
                </Link>
              </li>
              <li>
                <Link to="/education" className="hover:text-primary transition">
                  Education
                </Link>
              </li>
              <li>
                <Link to="/health" className="hover:text-primary transition">
                  Health
                </Link>
              </li>
              <li>
                <Link to="/regions" className="hover:text-primary transition">
                  Regions
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>
                <Link
                  to="/government-services"
                  className="hover:text-primary transition"
                >
                  Government Services
                </Link>
              </li>
              <li>
                <Link
                  to="/invest-in-kenya"
                  className="hover:text-primary transition"
                >
                  Invest in Kenya
                </Link>
              </li>
              <li>
                <Link
                  to="/useful-links"
                  className="hover:text-primary transition"
                >
                  Useful Links
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-primary transition">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:text-primary transition"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-of-use"
                  className="hover:text-primary transition"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="hover:text-primary transition"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>
                <Link
                  to="/contact-us"
                  className="hover:text-primary transition"
                >
                  General Inquiries
                </Link>
              </li>
              <li>
                <Link to="/support" className="hover:text-primary transition">
                  Support
                </Link>
              </li>
              <li>
                <Link
                  to="/partnerships"
                  className="hover:text-primary transition"
                >
                  Partnerships
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-400 pt-6 flex flex-col sm:flex-row justify-between text-xs sm:text-sm text-gray-700 mt-8">
          <span>© 2025 Invest in Kenya. All rights reserved.</span>
          <div className="flex space-x-4 mt-2 sm:mt-0">
            <Link
              to="/privacy-policy"
              className="hover:text-primary transition"
            >
              Privacy Policy
            </Link>
            <Link to="/terms-of-use" className="hover:text-primary transition">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
