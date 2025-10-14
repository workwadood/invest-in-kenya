import React, { useState, useRef, useCallback, useEffect } from "react";
import { KeyIcon } from "@heroicons/react/24/outline";
import { Colors } from "../../../utils/Data";
import { validatePasswords } from "../../../utils/validation";

const InputField = React.memo(
  ({
    label,
    name,
    type = "password",
    value,
    onChange,
    placeholder,
    error,
    primaryColor = Colors.primary,
  }) => (
    <div className="flex flex-col space-y-1">
      <label htmlFor={name} className="text-sm font-medium text-gray-700">
        {label} <span className="text-red-500">*</span>
      </label>
      <input
        type={type}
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
      {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
    </div>
  )
);
InputField.displayName = "InputField";

// --- PasswordForm Component ---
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
  const [successMessage, setSuccessMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const toastTimeoutRef = useRef(null);

  // Refactored to use functional state updates for reliability
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }, []);

  const showSuccess = useCallback((msg) => {
    setSuccessMessage(msg);
    setShowToast(true);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);

    // Use a single timeout structure for clean exit and animation control
    toastTimeoutRef.current = setTimeout(() => {
      setShowToast(false);
      // Wait for the fade-out animation (300ms) before clearing message
      toastTimeoutRef.current = setTimeout(() => setSuccessMessage(""), 300);
    }, 3000);
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();

      // Validate all fields
      const validationErrors = validatePasswords(formData);

      if (validationErrors) {
        setErrors(validationErrors);
        return;
      }

      // --- Successful Submission Logic ---

      // 1. Log the data (in a real app, this would be an API call)
      console.log("✅ Updated Password:", formData);

      // 2. Show success message
      showSuccess("Password updated successfully!");

      // 3. Clear form and errors
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setErrors({});
    },
    [formData, showSuccess]
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 flex flex-col"
    >
      {/* Toast Notification using transition classes for fade-in/out */}
      {successMessage && (
        <div
          className={`fixed top-5 right-5 bg-green-500 text-white px-6 py-3 rounded-lg shadow-xl transition-opacity duration-300 z-50 ${
            showToast ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          {successMessage}
        </div>
      )}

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
          primaryColor={Colors.primary}
        />
        <InputField
          label="New Password"
          name="newPassword"
          value={formData.newPassword}
          onChange={handleChange}
          placeholder="Enter new password (min. 8 characters)"
          error={errors.newPassword}
          primaryColor={Colors.primary}
        />
        <InputField
          label="Confirm New Password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm new password"
          error={errors.confirmPassword}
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
