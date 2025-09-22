import React from "react";
import { Colors } from "../../../utils/Data";

const ContactUs = () => {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#f9fafb" }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 rounded-2xl shadow-lg border border-gray-200 overflow-hidden bg-white">
        
        {/* Left Section - Contact Info */}
        <div className="p-8 flex flex-col justify-between">
          <div>
            <h2
              className="text-4xl font-bold mb-4"
              style={{ color: Colors.primary }}
            >
              Get in Touch
            </h2>
            <p className="text-gray-600 mb-6">
              Have questions or want to learn more about InvestInKenya.co.ke?
              We’d love to hear from you. Reach out through any of the
              following ways:
            </p>

            <ul className="list-none space-y-4">
              <li className="flex items-center">
                <div
                  className="w-4 h-4 rounded-full mr-3"
                  style={{ backgroundColor: Colors.primary }}
                ></div>
                <p className="text-gray-700">info@investinkenya.co.ke</p>
              </li>
              <li className="flex items-center">
                <div
                  className="w-4 h-4 rounded-full mr-3"
                  style={{ backgroundColor: Colors.primary }}
                ></div>
                <p className="text-gray-700">
                  investinkenya.co.ke/contact
                </p>
              </li>
              <li className="flex items-center">
                <div
                  className="w-4 h-4 rounded-full mr-3"
                  style={{ backgroundColor: Colors.primary }}
                ></div>
                <p className="text-gray-700">+254 700 123 456</p>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="flex space-x-4 mt-8">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full shadow-md"
              style={{ backgroundColor: Colors.primary }}
            >
              <i className="fab fa-facebook-f text-white"></i>
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full shadow-md"
              style={{ backgroundColor: Colors.primary }}
            >
              <i className="fab fa-twitter text-white"></i>
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full shadow-md"
              style={{ backgroundColor: Colors.primary }}
            >
              <i className="fab fa-linkedin-in text-white"></i>
            </a>
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <div className="p-8" style={{ backgroundColor: "#f9fafb" }}>
          <h3
            className="text-2xl font-semibold mb-6"
            style={{ color: Colors.primary }}
          >
            Send us a Message
          </h3>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Name
              </label>
              <input
                type="text"
                className="w-full rounded-lg px-4 py-2 focus:outline-none"
                style={{
                  border: `1px solid ${Colors.primary}`,
                  boxShadow: `0 0 0 2px transparent`,
                }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                className="w-full rounded-lg px-4 py-2 focus:outline-none"
                style={{
                  border: `1px solid ${Colors.primary}`,
                  boxShadow: `0 0 0 2px transparent`,
                }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                rows="5"
                className="w-full rounded-lg px-4 py-2 focus:outline-none"
                style={{
                  border: `1px solid ${Colors.primary}`,
                  boxShadow: `0 0 0 2px transparent`,
                }}
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg font-semibold text-white shadow-md transition hover:opacity-90 hover:scale-105"
              style={{ backgroundColor: Colors.primary }}
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
