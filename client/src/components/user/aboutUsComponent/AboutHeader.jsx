import React from "react";
import { Colors } from "../../../utils/Data";
import { Link } from "react-router-dom";

const AboutHeader = () => {
  return (
    <div
      className="flex justify-center items-center min-h-screen px-4 sm:px-6 md:px-8 py-6"
      style={{ backgroundColor: Colors.primary }}
    >
      <div
        className="rounded-3xl px-4 sm:px-6 md:px-8 py-6 flex flex-col lg:flex-row items-center space-y-8 lg:space-y-0 lg:space-x-12 max-w-7xl mx-auto"
        style={{ backgroundColor: Colors.primary }}
      >
        {/* Left Content Section */}
        <div className="flex-1 text-white text-center lg:text-left">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
            About us
          </h1>
          <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold mb-4 sm:mb-6">
            Welcome to InvestInKenya — Your Gateway to Business, Education,
            Industry, and Tourism in Kenya
          </h2>
          <p className="text-xs sm:text-sm md:text-base mb-6 sm:mb-8 leading-relaxed">
            At InvestInKenya.co.ke, we are dedicated to being your premier
            gateway to the dynamic economic landscape of Kenya. Our mission is
            to connect investors with unparalleled opportunities across thriving
            sectors, fostering sustainable growth and prosperity for all.
          </p>
          <Link to="/opportunities">
            <button
              className="px-5 sm:px-6 py-2 sm:py-3 border border-white rounded-full font-medium text-xs sm:text-sm md:text-base hover:bg-white transition-colors duration-300"
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = Colors.primary)
              }
              onMouseLeave={(e) => (e.currentTarget.style.color = "white")}
            >
              Discover Opportunities
            </button>
          </Link>
        </div>

        {/* Right Image Section */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md h-auto aspect-[10/9]">
            <img
              src="https://images.unsplash.com/photo-1669333490889-194e8f46a766?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8a2VueWElMjBidWlsZGluZ3N8ZW58MHx8MHx8fDA%3D"
              alt="Modern cityscape with tall buildings"
              className="absolute inset-0 w-full h-full object-cover rounded-3xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutHeader;
