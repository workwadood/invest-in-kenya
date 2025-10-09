import React, { useState } from "react";
import { Colors } from "../../utils/Data";
import { FcGoogle } from "react-icons/fc";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link } from "react-router-dom";
import { validateLogin } from "../../utils/validation";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateLogin(formData); // ✅ using external function
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log("Login submitted:", formData);
      // 🔥 API call / backend login here
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left Side (Form) */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-6 sm:px-10 md:px-16 lg:px-20 py-12">
        <div className="w-full max-w-md space-y-6">
          <h1 className="text-center text-3xl sm:text-4xl font-bold text-gray-900">
            Welcome Back
          </h1>

          <p className="text-center text-gray-500 text-base sm:text-lg">
            Login to Invest in Kenya
          </p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Email */}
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
                } bg-gray-50 px-4 py-3 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                className={`w-full rounded-xl border ${
                  errors.password ? "border-red-500" : "border-gray-300"
                } bg-gray-50 px-4 py-3 pr-12 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2`}
              />
              <span
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
              </span>
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">{errors.password}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-xl py-3 text-lg font-semibold text-white transition-colors duration-300"
              style={{ backgroundColor: Colors.primary }}
            >
              Log in
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-3 text-gray-500">Or log in with</span>
            </div>
          </div>

          {/* Google login */}
          <button className="flex items-center justify-center gap-3 w-full border border-gray-300 rounded-xl py-3 bg-white hover:bg-gray-100 transition">
            <FcGoogle size={24} />
            <span className="text-gray-700 font-medium">
              Continue with Google
            </span>
          </button>

          {/* Sign Up Link */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold hover:underline"
              style={{ color: Colors.primary }}
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side (Background Shape) */}
      <div className="hidden md:block w-1/2 relative">
        <div
          className="absolute inset-0 rounded-l-full"
          style={{
            borderTopLeftRadius: "100% 100%",
            borderBottomLeftRadius: "100% 100%",
            background: `linear-gradient(to bottom, #b54737 5%, #3e603e 90%)`,
          }}
        ></div>
      </div>
    </div>
  );
};

export default Login;
