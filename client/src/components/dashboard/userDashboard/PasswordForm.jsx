import React, { useState, useCallback } from "react";
import { KeyIcon } from "@heroicons/react/24/outline";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Colors } from "../../../utils/Data";
import { validatePasswords } from "../../../utils/validation";
import axios from "axios";
import Swal from "sweetalert2";

const InputField = React.memo(
  ({
    label,
    name,
    type = "password",
    value,
    onChange,
    placeholder,
    error,
    showPassword,
    togglePassword,
    primaryColor = Colors.primary,
  }) => (
    <div className="flex flex-col space-y-1 relative">
      <label htmlFor={name} className="text-sm font-medium text-gray-700">
        {label} <span className="text-red-500">*</span>
      </label>

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full border rounded-lg px-4 py-2.5 text-gray-800 transition duration-150 ease-in-out
          placeholder-gray-400 focus:ring-1 ${
            error
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-300 focus:border-primary focus:ring-primary"
          }`}
          style={{
            "--tw-ring-color": error ? "#ef4444" : primaryColor,
            "--tw-border-color": error ? "#ef4444" : primaryColor,
          }}
          autoComplete={
            name === "currentPassword" ? "current-password" : "new-password"
          }
        />

        {/* 👁️ Eye Toggle Button */}
        <span
          className="absolute right-4 top-3 cursor-pointer text-gray-400 hover:text-gray-600"
          onClick={() => togglePassword(name)}
        >
          {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
        </span>
      </div>

      {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
    </div>
  )
);
InputField.displayName = "InputField";

const PasswordForm = ({
  section = {
    title: "Change Password",
    description: "Update your current password to a new, secure one.",
  },
}) => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [showPasswords, setShowPasswords] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }, []);

  const togglePassword = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      const validationErrors = validatePasswords(formData);
      if (validationErrors) {
        setErrors(validationErrors);
        return;
      }

      try {
        const res = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/auth/change/password`,
          {
            currentPassword: formData.currentPassword,
            newPassword: formData.newPassword,
          },
          { withCredentials: true }
        );

        Swal.fire({
          icon: "success",
          title: "Success!",
          text: res.data.message || "Password updated successfully!",
          confirmButtonColor: Colors.primary,
        });

        setFormData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
        setErrors({});
      } catch (error) {
        const message =
          error.response?.data?.message || "Failed to update password!";
        Swal.fire({
          icon: "error",
          title: "Error",
          text: message,
          confirmButtonColor: "#ef4444",
        });
      }
    },
    [formData]
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200"
    >
      {/* Header Section */}
      <div className="flex items-start border-b pb-4 mb-6">
        <KeyIcon
          className="w-8 h-8 p-1.5 rounded-full mr-4 text-white flex-shrink-0"
          style={{ backgroundColor: Colors.primary }}
        />
        <div>
          <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
          <p className="text-sm text-gray-500">{section.description}</p>
        </div>
      </div>

      {/* Input Fields */}
      <div className="space-y-6 flex-1">
        <InputField
          label="Current Password"
          name="currentPassword"
          value={formData.currentPassword}
          onChange={handleChange}
          placeholder="Enter current password"
          error={errors.currentPassword}
          showPassword={showPasswords.currentPassword}
          togglePassword={togglePassword}
          primaryColor={Colors.primary}
        />
        <InputField
          label="New Password"
          name="newPassword"
          value={formData.newPassword}
          onChange={handleChange}
          placeholder="Enter new password (min. 8 characters)"
          error={errors.newPassword}
          showPassword={showPasswords.newPassword}
          togglePassword={togglePassword}
          primaryColor={Colors.primary}
        />
        <InputField
          label="Confirm New Password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm new password"
          error={errors.confirmPassword}
          showPassword={showPasswords.confirmPassword}
          togglePassword={togglePassword}
          primaryColor={Colors.primary}
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="mt-8 w-full py-3 px-4 rounded-xl text-white font-semibold transition duration-200 shadow-md hover:opacity-90 active:scale-[0.99]"
        style={{ backgroundColor: Colors.primary }}
      >
        Update Password
      </button>
    </form>
  );
};

export default PasswordForm;
