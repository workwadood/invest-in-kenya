import React from "react";
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebook } from "react-icons/fa";

const Signup = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navbar (optional - remove if you already have navbar) */}
      <nav className="flex items-center justify-between px-8 py-4 shadow-sm">
        <div className="text-xl font-bold text-blue-700">
          INVEST <span className="text-gray-700">in Kenya</span>
        </div>
        <ul className="flex items-center space-x-6 text-gray-700 font-medium">
          <li>Home</li>
          <li>Invest in Kenya</li>
          <li>News</li>
          <li>About us</li>
          <li>Terms of Use</li>
          <li>Regions</li>
          <li>Privacy Policy</li>
        </ul>
        <div className="space-x-2">
          <button className="px-4 py-2 bg-blue-500 text-white rounded-md">
            Login
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md">
            Sign Up
          </button>
        </div>
      </nav>

      {/* Signup Section */}
      <div className="flex flex-1 items-center justify-center px-6">
        <div className="flex w-full max-w-5xl">
          {/* Left Side */}
          <div className="flex-1 flex flex-col justify-center px-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Create Your Account
            </h1>
            <p className="text-gray-600 mb-6">Join invest in Kenya today</p>

            <button className="w-full bg-gray-100 text-gray-800 font-medium py-3 rounded-md mb-4">
              Sign up
            </button>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Full name"
                className="w-full px-4 py-3 border rounded-md focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email address"
                className="w-full px-4 py-3 border rounded-md focus:outline-none"
              />
              <div className="relative">
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-3 border rounded-md focus:outline-none pr-10"
                />
                <span className="absolute right-3 top-3 text-gray-500">👁️</span>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-md"
              >
                Sign up
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center my-6">
              <hr className="flex-1 border-gray-300" />
              <span className="px-2 text-gray-500 text-sm">Or Sign up with</span>
              <hr className="flex-1 border-gray-300" />
            </div>

            {/* Social Buttons */}
            <div className="flex space-x-4">
              <button className="flex-1 flex items-center justify-center border rounded-md py-3">
                <FcGoogle className="text-xl" />
              </button>
              <button className="flex-1 flex items-center justify-center border rounded-md py-3">
                <FaApple className="text-xl" />
              </button>
              <button className="flex-1 flex items-center justify-center border rounded-md py-3">
                <FaFacebook className="text-xl text-blue-600" />
              </button>
            </div>

            {/* Terms */}
            <p className="text-xs text-gray-500 mt-6 text-center">
              By signing up, you agree to the{" "}
              <a href="#" className="text-blue-500">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-blue-500">
                Privacy Policy
              </a>
              .
            </p>
          </div>

          {/* Right Side Circle */}
          <div className="hidden md:flex flex-1 items-center justify-center">
            <div className="w-[500px] h-[500px] bg-blue-400 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
