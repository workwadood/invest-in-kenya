import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { Colors } from "../../utils/Data";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { validateSignUp } from "../../utils/validation";
import { registerUser } from "../../redux/slices/userSlice";
import logo from "../../assets/logo/LOGO.png";
const API_URL = import.meta.env.VITE_API_URL;
import Swal from "sweetalert2";

const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, message } = useSelector((state) => state.user);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateSignUp(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      dispatch(
        registerUser({
          name: formData.fullName,
          email: formData.email,
          password: formData.password,
          confirmPassword: formData.password,
          gender: "female",
        })
      );
    }
  };

  // Redirect after successful signup
  useEffect(() => {
    if (message && !loading && !error) {
      Swal.fire({
        title: "🎉 Signup Successful!",
        text: message || "Your account has been created successfully.",
        icon: "success",
        confirmButtonColor: Colors.primary,
        confirmButtonText: "Go to Login",
        background: "#fff",
      }).then(() => {
        navigate("/login");
      });
    }
  }, [message, loading, error, navigate]);
  useEffect(() => {
    if (error && !loading) {
      Swal.fire({
        title: "❌ Signup Failed",
        text: error,
        icon: "error",
        confirmButtonColor: Colors.primary,
      });
    }
  }, [error, loading]);

  // Google signup callback
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const googleSignup = query.get("googleSignup");
    if (googleSignup === "true") {
      alert("Signup successful via Google!");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left Side - Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-6 sm:px-10 md:px-16 lg:px-20 py-12 bg-white relative">
        {/* Back to Home Button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-6 left-6 hover:text-[#D4AF37] transition"
          style={{ color: Colors.primary }}
          title="Go back to home"
        >
          <IoClose size={30} />
        </button>

        {/* Subtle gold gradient glow */}
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 20% 30%, #D4AF37 0%, transparent 50%), radial-gradient(circle at 80% 70%, #006400 0%, transparent 50%)",
          }}
        ></div>

        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 sm:p-10 relative z-10">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img
              src={logo}
              alt="Invest in Kenya Logo"
              className="h-22 w-auto object-contain"
            />
          </div>

          <p className="text-center text-gray-500 text-base sm:text-lg mb-8">
            Create your{" "}
            <span className="text-[#D4AF37] font-medium">Invest in Kenya</span>{" "}
            account
          </p>

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Full Name */}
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
                } bg-gray-50 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]`}
              />
              {errors.fullName && (
                <p className="mt-1 text-sm text-red-500">{errors.fullName}</p>
              )}
            </div>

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
                } bg-gray-50 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]`}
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
                autoComplete="new-password"
                className={`w-full rounded-xl border ${
                  errors.password ? "border-red-500" : "border-gray-300"
                } bg-gray-50 px-4 py-3 pr-12 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]`}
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
              className="w-full rounded-xl py-3 text-lg font-semibold text-white transition-transform duration-300 hover:scale-[1.02] shadow-md"
              style={{
                backgroundColor: Colors.primary,
              }}
            >
              {loading ? "Registering..." : "Sign up"}
            </button>

            {error && <p className="text-center text-red-500">{error}</p>}
          </form>

          {/* Divider */}
          <div className="flex items-center justify-center my-6">
            <span className="w-1/5 border-t border-gray-300"></span>
            <span className="mx-3 text-gray-400 text-sm">or</span>
            <span className="w-1/5 border-t border-gray-300"></span>
          </div>

          {/* Google signup */}
          <button
            onClick={() => {
              window.location.href = `${API_URL}/api/auth/google?signup=true&redirect=/user-dashboard`;
            }}
            className="w-full flex items-center justify-center gap-3 border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 rounded-lg py-3 transition-all duration-300"
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Continue with Google
          </button>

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

          {/* ✅ Mobile Only Login Link */}
          <p className="text-center text-gray-500 text-sm mt-6 md:hidden">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#D4AF37] font-medium hover:underline transition"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div
        className="hidden md:flex w-full md:w-1/2 relative flex-col justify-center items-center p-12 text-center text-white"
        style={{
          background: `linear-gradient(145deg, ${Colors.primary} 30%, ${Colors.dark} 100%)`,
        }}
      >
        {/* Logo droplet */}
        <div
          className="mb-4 w-6 h-10 rounded-full"
          style={{
            background: `linear-gradient(to bottom, ${Colors.gold}, ${Colors.primary})`,
            boxShadow: `0 0 10px ${Colors.gold}80`,
          }}
        ></div>

        {/* Logo Title */}
        <h2 className="text-4xl font-light mb-8 text-white tracking-wide">
          Invest In Kenya
        </h2>

        {/* Greeting */}
        <h1 className="text-5xl font-bold mb-6" style={{ color: Colors.gold }}>
          Join the Movement!
        </h1>

        {/* Subtitle */}
        <p className="text-lg font-light max-w-sm mb-12 opacity-90 text-gray-100">
          Start your journey toward empowering Kenya’s future through
          investment.
        </p>

        {/* Login Button */}
        <p className="text-center text-sm text-white mt-2 mb-4">
          Already have an account?
        </p>
        <Link
          to="/login"
          className="z-10 rounded-full py-3 px-12 text-lg font-semibold text-white transition-transform duration-300 shadow-md hover:scale-105"
          style={{
            background: `linear-gradient(to right, ${Colors.gold}, ${Colors.primary})`,
          }}
        >
          LOGIN
        </Link>

        {/* Decorative Elements */}
        <div
          className="absolute top-10 right-10 w-24 h-24 rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${Colors.gold} 0%, ${Colors.primary} 100%)`,
            opacity: 0.6,
            filter: "blur(15px)",
          }}
        ></div>
      </div>
    </div>
  );
};

export default SignUp;
