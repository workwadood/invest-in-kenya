import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, setUser } from "../../redux/slices/userSlice";
import { useNavigate, Link } from "react-router-dom";
import { Colors } from "../../utils/Data";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { validateLogin } from "../../utils/validation";
import {
  FaFacebookF,
  FaGooglePlusG,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import logo from "../../assets/logo/LOGO.png";
import Swal from "sweetalert2";

const API_URL = import.meta.env.VITE_API_URL;

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((state) => state.user);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const token = query.get("token");
    const userData = query.get("user");

    if (token && userData) {
      const parsedUser = JSON.parse(decodeURIComponent(userData));
      localStorage.setItem("token", token);
      localStorage.setItem("userData", JSON.stringify(parsedUser));

      // ✅ Redux state update
      dispatch(setUser(parsedUser));

      if (parsedUser.role === "user") navigate("/user-dashboard");
      else navigate("/admin-dashboard");
    }
  }, [dispatch, navigate]);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const googleSignup = query.get("googleSignup");
    if (googleSignup === "true") {
      Swal.fire({
        icon: "success",
        title: "Signup Successful 🎉",
        text: "You have signed up via Google!",
        showConfirmButton: false,
        timer: 2000,
      });
      navigate("/login");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateLogin(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        const res = await dispatch(loginUser(formData)).unwrap();
        localStorage.setItem("token", res.token);
        localStorage.setItem("userData", JSON.stringify(res.user));
        Swal.fire({
          icon: "success",
          title: "Welcome Back 👋",
          text: "Login successful!",
          showConfirmButton: false,
          timer: 2000,
        });

        if (res.user.role === "user") navigate("/user-dashboard");
        else navigate("/admin-dashboard");
      } catch (err) {
        console.error("Login error:", err);
        Swal.fire({
          icon: "error",
          title: "Login Failed ❌",
          text: "Please check your email or password and try again.",
          confirmButtonColor: "#D4AF37",
        });
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left Form Section */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-6 sm:px-10 md:px-16 lg:px-20 py-12 bg-white relative">
        {/* ✅ Back to Home Cross Button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-6 left-6 hover:text-[#D4AF37] transition"
          style={{ color: Colors.primary }}
          title="Go back to home"
        >
          <IoClose size={30} />
        </button>

        {/* Optional subtle gradient pattern */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 20% 30%, #D4AF37 0%, transparent 50%), radial-gradient(circle at 80% 70%, #ffb400 0%, transparent 50%)",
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
            Login to{" "}
            <span className="text-[#D4AF37] font-medium">Invest in Kenya</span>
          </p>

          {error && <p className="text-center text-red-500">{error}</p>}

          <form className="space-y-5" onSubmit={handleLoginSubmit}>
            {/* Email */}
            <div>
              <input
                type="email"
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
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full rounded-xl border ${
                  errors.password ? "border-red-500" : "border-gray-300"
                } bg-gray-50 px-4 py-3 pr-12 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]`}
              />
              <span
                className="absolute right-4 top-[30%] -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
              </span>
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">{errors.password}</p>
              )}
              <Link
                to="/forgot-password"
                className="block text-right mt-2 text-sm text-gray-500 hover:text-[#D4AF37] transition"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl py-3 text-lg font-semibold text-white transition-transform duration-300 hover:scale-[1.02] shadow-md"
              style={{
                background: `${Colors.primary}`,
              }}
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center justify-center my-6">
            <span className="w-1/5 border-t border-gray-300"></span>
            <span className="mx-3 text-gray-400 text-sm">or</span>
            <span className="w-1/5 border-t border-gray-300"></span>
          </div>

          {/* Google Signup */}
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

          {/* Mobile Only Sign Up Link */}
          <p className="text-center text-gray-500 text-sm mt-6 md:hidden">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-[#D4AF37] font-medium hover:underline transition"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>

      {/* Right Gradient Section */}
      <div
        className="hidden md:flex w-full md:w-1/2 relative flex-col justify-center items-center p-12 text-center text-white"
        style={{
          background: `linear-gradient(145deg, ${Colors.primary} 30%, ${Colors.dark} 100%)`,
        }}
      >
        <div
          className="mb-4 w-6 h-10 rounded-full"
          style={{
            background: `linear-gradient(to bottom, ${Colors.gold}, ${Colors.primary})`,
            boxShadow: `0 0 10px ${Colors.gold}80`,
          }}
        ></div>

        <h2 className="text-4xl font-light mb-8 text-white tracking-wide">
          Invest In Kenya
        </h2>

        <h1
          className="text-5xl font-bold mb-6 text-gold"
          style={{ color: Colors.gold }}
        >
          Glad to see you!
        </h1>

        <p className="text-lg font-light max-w-sm mb-12 opacity-90 text-gray-100">
          Empowering opportunities through investment in Kenya’s future.
        </p>

        <p className="text-center text-sm text-white mt-2 mb-4">
          Don’t have an account?{" "}
        </p>
        <Link
          to="/signup"
          className="z-10 rounded-full py-3 px-12 text-lg font-semibold text-white transition-transform duration-300 shadow-md hover:scale-105"
          style={{
            background: `linear-gradient(to right, ${Colors.gold}, ${Colors.primary})`,
          }}
        >
          SIGN UP
        </Link>

        <div
          className="absolute top-10 right-10 w-24 h-24 rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${Colors.gold} 0%, ${Colors.primary} 100%)`,
            opacity: 0.6,
            filter: "blur(15px)",
          }}
        ></div>

        <div
          className="absolute top-0 right-0 w-full h-full"
          style={{
            background:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='%23D4AF37' d='M50,150 L150,150 L150,50 L50,50 Z' transform='translate(100 100) rotate(-45) translate(-100 -100)'%3E%3C/path%3E%3C/svg%3E\") no-repeat center center",
            opacity: 0.08,
          }}
        ></div>
      </div>
    </div>
  );
};

export default Login;
