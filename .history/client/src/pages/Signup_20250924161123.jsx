import React, { useState } from "react";
import { Colors } from "../utils/Data";
import { FaGoogle, FaApple, FaFacebookF } from "react-icons/fa";

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    let newErrors = {};

    // Full Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (!/^[A-Za-z\s]+$/.test(formData.fullName)) {
      newErrors.fullName = "Full name should not contain numbers";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    // Password validation
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log("Form submitted:", formData);
      // ✅ call API or backend here
    }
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

        {/* Sign-up Form */}
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Full name"
              value={formData.fullName}
              onChange={handleChange}
              className={`w-full rounded-xl border ${
                errors.fullName ? "border-red-500" : "border-gray-300"
              } bg-gray-50 px-5 py-3 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2`}
            />
            {errors.fullName && (
              <p className="mt-1 text-sm text-red-500">{errors.fullName}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              className={`w-full rounded-xl border ${
                errors.email ? "border-red-500" : "border-gray-300"
              } bg-gray-50 px-5 py-3 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          <div className="relative">
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
              className={`w-full rounded-xl border ${
                errors.password ? "border-red-500" : "border-gray-300"
              } bg-gray-50 px-5 py-3 pr-12 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2`}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600">
              👁
            </span>
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-xl py-3 text-lg font-semibold text-white transition-colors duration-300"
            style={{ backgroundColor: Colors.primary }}
          >
            Sign up
          </button>
        </form>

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
          <button className="flex h-12 w-24 items-center justify-center rounded-xl border border-gray-300 hover:bg-gray-100">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png"
              alt="Google"
              className="h-6 w-6"
            />
          </button>

          <button className="flex h-12 w-24 items-center justify-center rounded-xl border border-gray-300 hover:bg-gray-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-black"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="..." />
            </svg>
          </button>

          <button className="flex h-12 w-24 items-center justify-center rounded-xl border border-gray-300 hover:bg-gray-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="currentColor"
              viewBox="0 0 24 24"
              style={{ color: Colors.primary }}
            >
              <path d="M9 8h-3v4h3v12h5v-12h3.64l.36-4h-4v-1.67C14 6.39 14.15 6 15.55 6h2.45V3h-4c-3.12 0-4 1.64-4 3.53v2.47z" />
            </svg>
          </button>
        </div>

        {/* Terms */}
        <p className="mt-8 text-center text-xs text-gray-500">
          By signing up, you agree to the{" "}
          <a
            href="#"
            className="font-semibold hover:underline"
            style={{ color: Colors.primary }}
          >
            Terms of Service
          </a>{" "}
          and{" "}
          <a
            href="#"
            className="font-semibold hover:underline"
            style={{ color: Colors.primary }}
          >
            Privacy Policy
          </a>
          .
        </p>
      </div>

      {/* Right Side */}
      <div className="w-1/2 relative">
        <div
          className="absolute inset-y-0 right-0 w-full rounded-l-full  transform translate-x-30"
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
