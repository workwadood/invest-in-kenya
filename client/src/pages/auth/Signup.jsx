import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Colors } from "../../utils/Data";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { validateSignUp } from "../../utils/validation";
import { registerUser } from "../../redux/slices/userSlice";

const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, auth, message } = useSelector((state) => state.user);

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

  // Redirect after successful signup (manual or Google)
  useEffect(() => {
    if (message && !loading && !error) {
      alert(message); // show success
      navigate("/login"); // redirect to login page
    }
  }, [message, loading, error, navigate]);
  

  // If user comes back from Google signup callback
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
      <div className="w-full md:w-1/2 flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-24 py-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center md:text-left">
          Create Your Account
        </h1>

        <p className="mt-2 text-center md:text-left text-gray-500 text-base sm:text-lg">
          Join Invest in Kenya today.
        </p>

        {/* Sign-up Form */}
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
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
              } bg-gray-50 px-5 py-3 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2`}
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
              } bg-gray-50 px-5 py-3 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2`}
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
              } bg-gray-50 px-5 py-3 pr-12 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2`}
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
            {loading ? "Registering..." : "Sign up"}
          </button>

          {error && <p className="mt-2 text-red-500">{error}</p>}
        </form>

        {/* Divider */}
        <div className="relative mt-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-4 text-gray-500">Or sign up with</span>
          </div>
        </div>

        {/* Google signup */}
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
      <div className="hidden md:block md:w-1/2 relative">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, #b54737 5%, #3e603e 90%)`,
            borderTopLeftRadius: "100% 100%",
            borderBottomLeftRadius: "100% 100%",
          }}
        ></div>
      </div>
    </div>
  );
};

export default SignUp;
