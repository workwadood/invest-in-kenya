import React, { useState } from "react";
import { Colors } from "../utils/Data";

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Sign Up Data:", formData);
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Side - Form */}
      <div className="w-1/2 flex-col items-start bg-white pl-42 pr-8 py-16 space-y-8">
        <h1 className="text-left text-3xl font-bold text-gray-900 md:text-4xl">
          Create Your Account
        </h1>

        <p className="mt-2 text-left text-base font-medium text-gray-500 md:text-lg">
          Join Invest in Kenya today.
        </p>

        {/* Sign up/Login Toggle */}
        <div className="mt-8 flex rounded-full bg-gray-100 p-1">
          <button
            className="flex-1 rounded-full p-2 text-sm font-medium shadow-md transition-all duration-300"
            style={{
              backgroundColor: "white",
              color: Colors.primary,
            }}
          >
            Sign up
          </button>

          <button
            className="flex-1 rounded-full p-2 text-sm font-medium transition-all duration-300"
            style={{ color: "#6b7280" }}
          >
            Log in
          </button>
        </div>

        {/* Sign-up Form */}
        <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
          <div>
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Full name"
              value={formData.fullName}
              onChange={handleChange}
              required
              minLength={3}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-5 py-3 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2"
            />
            <span className="text-sm text-red-500 hidden peer-invalid:block">
              Please enter your full name (min 3 characters).
            </span>
          </div>

          <div>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              required
              className="peer w-full rounded-xl border border-gray-300 bg-gray-50 px-5 py-3 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2"
            />
            <span className="text-sm text-red-500 hidden peer-invalid:block">
              Please enter a valid email address.
            </span>
          </div>

          <div className="relative">
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              autoComplete="new-password"
              className="peer w-full rounded-xl border border-gray-300 bg-gray-50 px-5 py-3 pr-12 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600">
              👁
            </span>
            <span className="text-sm text-red-500 hidden peer-invalid:block">
              Password must be at least 6 characters.
            </span>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl py-3 text-lg font-semibold text-white transition-colors duration-300"
            style={{ backgroundColor: Colors.primary }}
          >
            Sign up
          </button>
        </form>
      </div>

      {/* Right Side */}
      <div className="w-1/2 relative">
        <div
          className="absolute inset-y-0 right-0 w-full rounded-l-full transform translate-x-30"
          style={{
            borderTopLeftRadius: "100% 100%",
            borderBottomLeftRadius: "100% 100%",
            backgroundColor: Colors.primary,
          }}
        ></div>
      </div>
    </div>
  );
};

export default SignUp;
