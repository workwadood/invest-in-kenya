import React from "react";
import { Colors,partners } from "../../utils/Data";

const PartnershipsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">

        {/* Header */}
        <div className="text-center mb-16">
          <h1
            className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4"
          >
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(90deg, ${Colors.primary} 0%, ${Colors.dark} 100%)`,
              }}
            >
              Our Partnerships
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We collaborate with industry leaders to bring the best experience and solutions to our users.
          </p>
        </div>

        {/* Partner Logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 items-center mb-20">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-2xl shadow-xl flex items-center justify-center hover:shadow-2xl transition duration-300 transform hover:scale-105 border border-gray-100"
            >
              <img src={partner.logo} alt={partner.name} className="max-h-16 object-contain" />
            </div>
          ))}
        </div>

        {/* Partnership Benefits */}
        <div className="text-center mb-16 space-y-6">
          <h2 className="text-3xl font-bold text-gray-800">Why Partner With Us?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Collaborating with us opens up new opportunities, enhances brand visibility, and allows access to our growing user base. Our partnerships are built on trust, innovation, and mutual growth.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition duration-300 transform hover:scale-[1.02]">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Brand Visibility</h3>
            <p className="text-gray-600">
              Get your brand featured across our platform, reaching thousands of potential customers.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition duration-300 transform hover:scale-[1.02]">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Collaborative Growth</h3>
            <p className="text-gray-600">
              Work together to create unique solutions that benefit both parties and the community.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition duration-300 transform hover:scale-[1.02]">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Exclusive Access</h3>
            <p className="text-gray-600">
              Gain insights, early access to features, and support that helps you stay ahead in the market.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-xl text-gray-600 mb-6">
            Interested in partnering with us? Let’s collaborate and create something amazing together.
          </p>
          <a
            href="/contact-us"
            className="inline-block px-8 py-3 text-white font-bold rounded-full shadow-lg transition duration-300 transform hover:scale-105"
            style={{
              backgroundImage: `linear-gradient(45deg, ${Colors.primary} 0%, ${Colors.dark} 100%)`,
            }}
          >
            Become a Partner
          </a>
        </div>
      </div>
    </div>
  );
};

export default PartnershipsPage;
