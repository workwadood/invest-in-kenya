// Footer.jsx
import React from 'react';
import {Colors} from '../../utils/Data';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: Colors.primary }} className="text-white p-8 md:p-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Logo and Social Media */}
          <div className="col-span-2 md:col-span-1">
            <div className="text-3xl font-semibold mb-6">
              INVEST<br />in Kenya
            </div>
            <div className="flex space-x-4 text-xl -ml-2">
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
              <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="#" aria-label="Website"><i className="fa-solid fa-earth-americas"></i></a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li><a href="#">Home</a></li>
              <li><a href="#">News</a></li>
              <li><a href="#">Business</a></li>
              <li><a href="#">Education</a></li>
              <li><a href="#">Health</a></li>
              <li><a href="#">Regions</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li><a href="#">Government Services</a></li>
              <li><a href="#">Invest in Kenya</a></li>
            </ul>
          </div>
          
          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li><a href="#">General Inquiries</a></li>
              <li><a href="#">Support</a></li>
            </ul>
          </div>
        </div>
        
        {/* Copyright Section */}
        <div className="border-t border-gray-400 pt-6 text-center text-sm text-gray-200 mt-8">
          © 2025 Invest in Kenya. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;