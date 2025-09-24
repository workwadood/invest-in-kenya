import React from "react";
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebook } from "react-icons/fa";

const Signup = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex w-full max-w-5xl">
        {/* Left Section */}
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
              className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="relative">
              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
              />
              <span className="absolute right-3 top-3 text-gray-400">
                👁️
              </span>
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

        {/* Right Section */}
        <div className="hidden md:block flex-1 bg-blue-400 rounded-l-full"></div>
      </div>
    </div>
  );
};

export default Signup;
