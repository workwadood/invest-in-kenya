import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { verifyOtp } from "../../redux/slices/userSlice";
import { Colors } from "../../utils/Data"; // ✅ Import Colors

const VerifyOtp = () => {
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(120); // 2 minutes countdown
  const { state } = useLocation();
  const email = state?.email;
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (timer > 0) {
      const countdown = setInterval(() => setTimer(timer - 1), 1000);
      return () => clearInterval(countdown);
    }
  }, [timer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(verifyOtp({ email, otp }));
    if (res.meta.requestStatus === "fulfilled") {
      navigate("/reset-password", { state: { email } });
    }
  };

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {/* ✅ Soft Gray Background */}
      <div className="bg-white shadow-xl rounded-2xl px-10 py-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          🔒 Verify Your OTP
        </h2>

        <p className="text-center text-gray-600 mb-6">
          We’ve sent a 6-digit verification code to your email: <br />
          <span
            className="font-medium"
            style={{ color: Colors.primary }}
          >
            {email}
          </span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Enter OTP
            </label>
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg focus:outline-none text-center text-lg tracking-widest"
              style={{
                borderColor: otp.length === 6 ? Colors.primary : "#d1d5db",
                boxShadow:
                  otp.length === 6
                    ? `0 0 0 2px ${Colors.primary}40`
                    : "none",
              }}
              maxLength={6}
              required
            />
          </div>

          <button
            type="submit"
            disabled={!otp || otp.length !== 6}
            className={`w-full py-3 rounded-lg text-white font-semibold transition-all duration-300 ${
              otp.length === 6
                ? "hover:opacity-90"
                : "cursor-not-allowed opacity-70"
            }`}
            style={{
              backgroundColor: otp.length === 6 ? Colors.primary : "#9ca3af",
            }}
          >
            Verify OTP
          </button>
        </form>

        <div className="text-center mt-6 text-sm text-gray-600">
          OTP expires in{" "}
          <span className="font-semibold" style={{ color: Colors.primary }}>
            {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
          </span>
        </div>

        {timer === 0 && (
          <p className="text-center text-red-500 font-medium mt-4">
            ⏰ OTP expired! Please request a new one.
          </p>
        )}
      </div>
    </div>
  );
};

export default VerifyOtp;
