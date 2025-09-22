import React from 'react';
import { Colors } from '../../../utils/Data';

const AboutHeader = () => {
  return (
    <div className="flex justify-center items-center min-h-screen p-4 sm:p-8 md:p-12" style={{ backgroundColor: Colors.primary }}>
      <div className="rounded-3xl p-6 sm:p-10 lg:p-16 flex flex-col lg:flex-row items-center space-y-8 lg:space-y-0 lg:space-x-12 max-w-7xl mx-auto shadow-2xl" style={{ backgroundColor: Colors.primary }}>
        {/* Left Content Section */}
        <div className="flex-1 text-white text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">About us</h1>
          <h2 className="text-xl sm:text-2xl font-semibold mb-6">
            Welcome to InvestInKenya Your Gateway to Business, Education, Industry, and Tourism in Kenya
          </h2>
          <p className="text-sm sm:text-base mb-8 leading-relaxed">
            At InvestInKenya.co.ke, we are dedicated to being your premier gateway to the dynamic economic landscape of Kenya. Our mission is to connect investors with unparalleled opportunities across thriving sectors, fostering sustainable growth and prosperity for all.
          </p>
          <button className="px-6 py-3 border border-white rounded-full font-medium text-sm sm:text-base hover:bg-white hover:text-blue-600 transition-colors duration-300">
            Discover Opportunities
          </button>
        </div>

        {/* Right Image Section */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-sm lg:max-w-md h-auto aspect-[10/9] overflow-hidden rounded-3xl shadow-xl">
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
