import React from "react";
import { Colors } from "../../../utils/Data";

const PrivacyPolicyContent = () => {
  return (
    <div className="bg-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto ">
        <h2
          className="text-3xl font-bold mb-6"
          style={{ color: Colors.primary }}
        >
          Introduction
        </h2>
        <p className="text-gray-700 mb-8">
          InvestInKenya.co.ke is committed to protecting the privacy of its
          users. This Privacy Policy outlines our practices regarding the
          collection, use, and disclosure of your information through our
          website. By accessing or using our services, you agree to the terms of
          this Privacy Policy.
        </p>

        <h3
          className="text-3xl font-bold mb-6"
          style={{ color: Colors.primary }}
        >
          Information we collect
        </h3>
        <p className="text-gray-700 mb-4">
          We collect various types of information to provide and improve our
          services to you.
        </p>

        <h4 className="text-xl font-bold text-gray-800 mb-2">
          Personal Information
        </h4>
        <p className="text-gray-700 mb-6">
          This includes information you voluntarily provide to us when you
          register, subscribe to newsletters, or interact with our services.
          This may include your name, email address, phone number, and any other
          details you choose to share.
        </p>

        <h4 className="text-xl font-bold text-gray-800 mb-2">Usage Data</h4>
        <p className="text-gray-700 mb-6">
          We automatically collect information about how you access and use the
          website, such as your IP address, browser type, device type, pages
          visited, time spent on pages, and referring URLs. This data helps us
          understand user behavior and improve our services.
        </p>

        <h3
          className="text-3xl font-bold mb-6"
          style={{ color: Colors.primary }}
        >
          How We Use Your Information
        </h3>
        <p className="text-gray-700 mb-4">
          The information we collect is used for various purposes, including:
        </p>

        <ul className="list-none space-y-2">
          <li className="flex items-start">
            <span
              className="text-primary mr-2"
              style={{ color: Colors.primary }}
            >
              &#9632;
            </span>
            <p className="text-gray-700">
              To provide and maintain our services.
            </p>
          </li>
          <li className="flex items-start">
            <span
              className="text-primary mr-2"
              style={{ color: Colors.primary }}
            >
              &#9632;
            </span>
            <p className="text-gray-700">
              To personalize your experience on our website.
            </p>
          </li>
          <li className="flex items-start">
            <span
              className="text-primary mr-2"
              style={{ color: Colors.primary }}
            >
              &#9632;
            </span>
            <p className="text-gray-700">
              To send you newsletters, marketing, or promotional materials and
              other information that may be of interest to you, with your
              consent.
            </p>
          </li>
          <li className="flex items-start">
            <span
              className="text-primary mr-2"
              style={{ color: Colors.primary }}
            >
              &#9632;
            </span>
            <p className="text-gray-700">
              To monitor the usage of our service and to detect, prevent, and
              address technical issues.
            </p>
          </li>
          <li className="flex items-start">
            <span
              className="text-primary mr-2"
              style={{ color: Colors.primary }}
            >
              &#9632;
            </span>
            <p className="text-gray-700">
              To improve our website content, features, and overall user
              experience.
            </p>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default PrivacyPolicyContent;
