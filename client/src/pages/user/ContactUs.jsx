import React, { useState } from "react";
import { Colors } from "../../utils/Data";
import { FiMail } from "react-icons/fi";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { validateContactForm } from "../../utils/validation";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateContactForm(formData);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    alert("Form submitted successfully!");
    setFormData({ fullName: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 text-gray-800">
      {/* Hero Section */}
      <div
        className="relative text-white py-24 px-4 sm:px-6 lg:px-8"
        style={{ background: `linear-gradient(to right, #b54737, #3e603e)` }}
      >
        <div className="relative max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            Let's Start a Conversation
          </h1>
          <p className="text-lg sm:text-xl font-light opacity-80">
            We're here to help you on your journey towards sustainable
            investment in Kenya. Reach out to us with any questions, comments,
            or opportunities.
          </p>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="relative z-10 -mt-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Details */}
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Get in Touch
              </h2>
              <p className="text-gray-600 mb-6">
                Our team is ready to provide tailored advice and connect you
                with the right opportunities.
              </p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <FiMail
                    className="h-6 w-6 mr-4 flex-shrink-0"
                    style={{ color: Colors.primary }}
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Email Address
                    </h3>
                    <p className="text-gray-600">info@investinkenya.co.ke</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <HiOutlineLocationMarker
                    className="h-6 w-6 mr-4 flex-shrink-0"
                    style={{ color: Colors.primary }}
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Our Office
                    </h3>
                    <p className="text-gray-600">Nairobi, Kenya</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Full Name */}
              <div>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className={`block w-full px-5 py-3 border rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 ${
                    errors.fullName
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-["
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-2 text-sm text-red-500">{errors.fullName}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <input
                  id="email"
                  name="email"
                  type="text"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className={`block w-full px-5 py-3 border rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 ${
                    errors.email
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-["
                  }`}
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-red-500">{errors.email}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message or query..."
                  className={`block w-full px-5 py-3 border rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 resize-none ${
                    errors.message
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-["
                  }`}
                ></textarea>
                {errors.message && (
                  <p className="mt-2 text-sm text-red-500">{errors.message}</p>
                )}
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-6 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white transition-all duration-300 transform hover:scale-105"
                style={{ backgroundColor: Colors.primary }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
