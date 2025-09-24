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
    // Add sign-up logic here
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Side - Form */}
      <div className="w-1/2 flex flex-col items-start justify-center px-6 sm:px-6 md:px-8 lg:px-1 py-3 mb-10 space-y-8">
        <h1 className="text-4xl font-extrabold text-black">Create Your Account</h1>
        <p className="text-xl font-semibold text-gray-600">Join invest in Kenya today</p>

        {/* Sign up tab */}
        <div className="w-full bg-gray-200 rounded-full p-2 mb-6 flex justify-center">
          <button className="bg-white text-gray-600 font-medium rounded-full py-2 px-12">
            Sign up
          </button>
        </div>

        <form className="w-full space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full name"
            className="w-full border border-gray-300 rounded-xl py-3 px-5 placeholder-gray-400 text-gray-700 focus:outline-none focus:ring-2"
            style={{ focusRingColor: Colors.primary }}
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email address"
            className="w-full border border-gray-300 rounded-xl py-3 px-5 placeholder-gray-400 text-gray-700 focus:outline-none focus:ring-2"
            style={{ focusRingColor: Colors.primary }}
            value={formData.email}
            onChange={handleChange}
            required
          />
          <div className="relative">
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full border border-gray-300 rounded-xl py-3 px-5 pr-12 placeholder-gray-400 text-gray-700 focus:outline-none focus:ring-2"
              style={{ focusRingColor: Colors.primary }}
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="new-password"
            />
            {/* Eye icon */}
            <svg
              className="w-5 h-5 text-gray-400 absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.458 12C3.732 7.943 7.522 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.478 0-8.268-2.943-9.542-7z"
              />
            </svg>
          </div>

          <button
            type="submit"
            className="w-full text-white py-3 rounded-xl text-lg font-semibold transition"
            style={{ backgroundColor: Colors.primary }}
          >
            Sign up
          </button>
        </form>

        {/* Or sign up with */}
        <div className="flex items-center justify-center w-full mt-8 space-x-3 text-gray-600 text-sm">
          <hr className="flex-grow border-gray-400" />
          <span className="whitespace-nowrap px-4">Or Sign up with</span>
          <hr className="flex-grow border-gray-400" />
        </div>

        {/* Social buttons */}
        <div className="flex space-x-6 mt-6">
          {/* Google */}
          <button className="w-20 h-12 border border-gray-300 rounded-xl flex justify-center items-center hover:bg-gray-100 transition">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png"
              alt="Google"
              className="w-6 h-6"
            />
          </button>
          {/* Apple */}
          <button className="w-20 h-12 border border-gray-300 rounded-xl flex justify-center items-center hover:bg-gray-100 transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 fill-current text-black"
              viewBox="0 0 24 24"
            >
              <path d="M16.365 1.43c-1.05.063-2.31.706-3.06 1.48-.659.67-1.233 1.755-1.014 2.78 1.086.044 2.3-.7 3.037-1.46.649-.657 1.192-1.795 1.037-2.8zM19.42 6.87c-.94-1.13-2.4-1.895-3.883-1.89-1.58.017-3.05 1.045-3.854 1.045-1..84 0-3.03-1.67-5.01-1.63-2.57.02-4.95 1.5-6.29 3.8-2.6 4.5-.66 11.13 1.875 14.78 1.25 1.9 2.73 4.04 4.66 3.96 1.87-.1 2.58-1.17 4.83-1.17 2.26 0 2.83 1.17 4.87 1.13 2.1-.02 3.42-1.93 4.66-3.9 1.48-2.3 2.08-4.55 2.1-4.67-.044-.02-4.06-1.57-4.1-6.16zm-4.3 13.12c-.56.73-1.22 1.45-2.14 1.42-1.18-.04-1.632-.83-3.04-.8-1.4.03-2.27.8-2.84 1.76-1.08 1.91-3.32 2.04-3.32 2.04s.05-2.04.9-4.13c.81-1.86 4.3-3.1 5.8-2.44 1.1.46 1.86 1.75 2.55 2.98 1.08 1.77 1.58 3.17 1.2 3.19z" />
            </svg>
          </button>
          {/* Facebook */}
          <button className="w-20 h-12 border border-gray-300 rounded-xl flex justify-center items-center hover:bg-gray-100 transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 fill-current"
              style={{ color: Colors.primary }}
              viewBox="0 0 24 24"
            >
              <path d="M9 8h-3v4h3v12h5v-12h3.64l.36-4h-4v-1.67C14 6.39 14.15 6 15.55 6h2.45V3h-4c-3.12 0-4 1.64-4 3.53v2.47z" />
            </svg>
          </button>
        </div>

        <p className="text-gray-600 text-xs mt-10 text-center w-full max-w-sm">
          By signing up, you agree to the{" "}
          <a href="#" className="underline" style={{ color: Colors.primary }}>
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="underline" style={{ color: Colors.primary }}>
            Privacy Policy
          </a>
          .
        </p>
      </div>

      {/* Right Side - Primary Semicircle */}
      <div className="w-1/2 relative">
        <div
          className="absolute inset-y-0 right-0 w-full rounded-l-full"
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
