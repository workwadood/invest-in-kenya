import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { resetPassword } from "../../redux/slices/userSlice";
import { Colors } from "../../utils/Data"; // ✅ import colors

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const { state } = useLocation();
  const email = state?.email;
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(resetPassword({ email, newPassword }));
    if (res.meta.requestStatus === "fulfilled") {
      alert("Password updated successfully!");
      navigate("/login");
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen"
      style={{ backgroundColor: "#f0f0f0" }} // ✅ gray background
    >
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200">
        <h2
          className="text-2xl font-bold text-center mb-6"
          style={{ color: Colors.primary }} // ✅ heading color
        >
          🔒 Reset Your Password
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              New Password
            </label>
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:outline-none"
              style={{ borderColor: Colors.primary, focusRingColor: Colors.primary }}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 mt-3 text-white font-semibold rounded-lg transition duration-200"
            style={{ backgroundColor: Colors.primary }}
          >
            Update Password
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-5">
          Remembered your password?{" "}
          <span
            onClick={() => navigate("/login")}
            className="font-medium cursor-pointer hover:underline"
            style={{ color: Colors.primary }}
          >
            Go to Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default ResetPassword;
