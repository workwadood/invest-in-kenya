import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../redux/slices/userSlice";
import { useNavigate, Link } from "react-router-dom";
import { Colors } from "../../utils/Data";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { validateLogin } from "../../utils/validation";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((state) => state.user);

  // Redirect after successful login
  useEffect(() => {
    if (user && !loading) {
      // alert("Login successful!");
      if (user.role === "user") navigate("/user-dashboard");
      else navigate("/admin-dashboard");
    }
  }, [user, loading, navigate]);

  // Google signup success alert
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const googleSignup = query.get("googleSignup");
    if (googleSignup === "true") {
      alert("Signup successful via Google!");
      navigate("/login"); // optional redirect
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Login submit
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateLogin(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      dispatch(loginUser(formData));
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left Form Section */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-6 sm:px-10 md:px-16 lg:px-20 py-12">
        <div className="w-full max-w-md space-y-6">
          <h1 className="text-center text-3xl sm:text-4xl font-bold text-gray-900">
            Welcome Back
          </h1>
          <p className="text-center text-gray-500 text-base sm:text-lg">
            Login to Invest in Kenya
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
                } bg-gray-50 px-4 py-3`}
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
                } bg-gray-50 px-4 py-3 pr-12`}
              />
              <span
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
              </span>
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">{errors.password}</p>
              )}
              {/* Forgot Password */}
              <Link
                to="/forgot-password"
                className="absolute right-0 top-full  mb-6 text-sm text-black-600 hover:underline "
              >
                Forgot Password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl py-3 text-lg font-semibold text-white transition-colors duration-300"
              style={{ backgroundColor: Colors.primary }}
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>

          {/* Google Signup */}
          <div className="mt-6">
            <button
              onClick={() => {
                window.location.href =
                  "http://localhost:5000/api/auth/google?signup=true";
              }}
              className="w-full flex items-center justify-center gap-3 border rounded-lg py-3 hover:bg-gray-100"
            >
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="w-5 h-5"
              />
              Continue with Google
            </button>
          </div>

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

      {/* Right Gradient Section */}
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
