import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { forgotPassword } from "../../redux/slices/userSlice";
import { useNavigate } from "react-router-dom";
import { FiMail, FiArrowRight, FiLoader } from "react-icons/fi";
import { Colors } from "../../utils/Data";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const res = await dispatch(forgotPassword(email));
      if (res.meta.requestStatus === "fulfilled") {
        setMessage(`✅ Success! We've sent an OTP to ${email}.`);
        setTimeout(() => navigate("/verify-otp", { state: { email } }), 1500);
      } else {
        const backendMsg = res.payload?.message?.toLowerCase() || "";
        setError(
          backendMsg.includes("not found")
            ? "❌ User not found! Please check your email."
            : res.payload?.message || "Something went wrong on the server."
        );
      }
    } catch {
      setError(
        "Something went wrong! Please check your connection and try again."
      );
    }

    setLoading(false);
  };

  return (
    <div
      className="flex justify-center items-center min-h-screen p-4"
      style={{
        background: "linear-gradient(135deg, #f7f7f7, #e9e9e9, #f5f5f5)", // 🩶 light gray gradient
      }}
    >
      <div
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 sm:p-10 transition-transform duration-300 hover:shadow-3xl"
        style={{
          boxShadow:
            "0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)",
        }}
      >
        <div className="text-center mb-8">
          <span
            className="inline-block p-3 rounded-full mb-4"
            style={{
              backgroundColor: `${Colors.primary}1A`,
              color: Colors.primary,
            }}
          >
            <FiMail className="w-6 h-6" />
          </span>
          <h2 className="text-3xl font-extrabold text-gray-900">
            Reset Password
          </h2>
          <p className="text-gray-500 mt-2 text-base">
            We’ll send a One-Time Password (OTP) to your registered email.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 text-gray-800 placeholder-gray-400 shadow-sm focus:outline-none transition"
              style={{
                borderColor: email ? Colors.primary : "rgb(229 231 235)",
                boxShadow: `0 0 0 3px ${Colors.primary}33`,
              }}
            />
          </div>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-400 text-red-700 p-3 rounded-md">
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}
          {message && (
            <div className="bg-green-50 border-l-4 border-green-400 text-green-700 p-3 rounded-md">
              <p className="text-sm font-medium">{message}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !email}
            className="w-full flex justify-center items-center gap-2 py-3.5 rounded-xl font-bold text-white shadow-lg transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02]"
            style={{
              backgroundColor: Colors.primary,
            }}
          >
            {loading ? (
              <>
                <FiLoader className="animate-spin w-5 h-5" /> Sending...
              </>
            ) : (
              <>
                Send OTP <FiArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-gray-500 text-sm">
          Remembered your password?{" "}
          <a
            href="/login"
            className="font-semibold transition duration-200 hover:text-opacity-80"
            style={{ color: Colors.primary }}
          >
            Go back to Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
