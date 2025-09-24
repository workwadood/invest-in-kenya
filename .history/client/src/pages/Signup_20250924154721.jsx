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
      {/* w-1/2 flex flex-col items-start justify-center px-40 py-16 space-y-8 */}
      {/* Left Side - Form */}
      <div className="w-1/2 flex flex-col items-start justify-center rounded-3xl bg-white px-6 py-16 space-y-8">
        <h1 className="text-center text-3xl font-bold text-gray-900 md:text-4xl">
          Create Your Account
        </h1>

        <p className="mt-2 text-center text-base font-medium text-gray-500 md:text-lg">
          Join Invest in Kenya today.
        </p>

        {/* Sign up/Login Toggle - a more dynamic approach */}

        <div className="mt-8 flex rounded-full bg-gray-100 p-1">
          <button className="flex-1 rounded-full bg-white p-2 text-sm font-medium text-blue-600 shadow-md transition-all duration-300">
            Sign up
          </button>

          <button className="flex-1 rounded-full p-2 text-sm font-medium text-gray-500 transition-all duration-300 hover:text-blue-600">
            Log in
          </button>
        </div>

        {/* --- */}

        {/* Sign-up Form */}

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {/* Input fields */}

          <div>
            <label htmlFor="fullName" className="sr-only">
              Full name
            </label>

            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Full name"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-5 py-3 text-gray-800 placeholder-gray-400 transition-colors duration-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="sr-only">
              Email address
            </label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-5 py-3 text-gray-800 placeholder-gray-400 transition-colors duration-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative">
            <label htmlFor="password" className="sr-only">
              Password
            </label>

            <input
              type="password"
              id="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="new-password"
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-5 py-3 pr-12 text-gray-800 placeholder-gray-400 transition-colors duration-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Eye icon for showing/hiding password */}

            <span className="absolute right-4 top-1/2 -translate-y-1/2 transform cursor-pointer text-gray-400 hover:text-gray-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>

                <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"></path>

                <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"></path>
              </svg>
            </span>
          </div>

          {/* Submit button */}

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3 text-lg font-semibold text-white transition-colors duration-300 hover:bg-blue-700"
          >
            Sign up
          </button>
        </form>

        {/* --- */}

        {/* Or sign up with */}

        <div className="relative mt-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>

          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-4 text-gray-500">Or sign up with</span>
          </div>
        </div>

        {/* Social buttons */}

        <div className="mt-6 flex justify-center space-x-4">
          <button className="flex h-12 w-24 items-center justify-center rounded-xl border border-gray-300 transition-colors duration-200 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png"
              alt="Google"
              className="h-6 w-6"
            />
          </button>

          <button className="flex h-12 w-24 items-center justify-center rounded-xl border border-gray-300 transition-colors duration-200 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-black"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M16.365 1.43c-1.05.063-2.31.706-3.06 1.48-.659.67-1.233 1.755-1.014 2.78 1.086.044 2.3-.7 3.037-1.46.649-.657 1.192-1.795 1.037-2.8zM19.42 6.87c-.94-1.13-2.4-1.895-3.883-1.89-1.58.017-3.05 1.045-3.854 1.045-1..84 0-3.03-1.67-5.01-1.63-2.57.02-4.95 1.5-6.29 3.8-2.6 4.5-.66 11.13 1.875 14.78 1.25 1.9 2.73 4.04 4.66 3.96 1.87-.1 2.58-1.17 4.83-1.17 2.26 0 2.83 1.17 4.87 1.13 2.1-.02 3.42-1.93 4.66-3.9 1.48-2.3 2.08-4.55 2.1-4.67-.044-.02-4.06-1.57-4.1-6.16zm-4.3 13.12c-.56.73-1.22 1.45-2.14 1.42-1.18-.04-1.632-.83-3.04-.8-1.4.03-2.27.8-2.84 1.76-1.08 1.91-3.32 2.04-3.32 2.04s.05-2.04.9-4.13c.81-1.86 4.3-3.1 5.8-2.44 1.1.46 1.86 1.75 2.55 2.98 1.08 1.77 1.58 3.17 1.2 3.19z" />
            </svg>
          </button>

          <button className="flex h-12 w-24 items-center justify-center rounded-xl border border-gray-300 transition-colors duration-200 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-blue-600"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M9 8h-3v4h3v12h5v-12h3.64l.36-4h-4v-1.67C14 6.39 14.15 6 15.55 6h2.45V3h-4c-3.12 0-4 1.64-4 3.53v2.47z" />
            </svg>
          </button>
        </div>

        {/* --- */}

        {/* Terms and Policy text */}

        <p className="mt-8 text-center text-xs text-gray-500">
          By signing up, you agree to the{" "}
          <a href="#" className="font-semibold text-blue-600 hover:underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="font-semibold text-blue-600 hover:underline">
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
