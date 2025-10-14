import React, { useState, useRef, useCallback, useEffect } from "react";
import { UserCircleIcon } from "@heroicons/react/24/outline";
import {Colors} from "../../../utils/Data"
import {validateName,validateEmail} from "../../../utils/validation"

const InputField = React.memo(({
  label,
  name,
  value,
  onChange,
  placeholder,
  error,
  type = "text",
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
    />
    {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
  </div>
));
InputField.displayName = 'InputField';


const ProfileForm = ({ section = { title: "Profile Settings", description: "Update your personal information." } }) => {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [avatar, setAvatar] = useState(null);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const toastTimeoutRef = useRef(null);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }, []);

  const handleAvatarChange = useCallback((e) => {
    const file = e.target.files[0];
    if (file) {
      if (avatar) URL.revokeObjectURL(avatar);
      const url = URL.createObjectURL(file);
      setAvatar(url);
    }
  }, [avatar]);

  useEffect(() => {
    return () => {
      if (avatar) URL.revokeObjectURL(avatar);
    };
  }, [avatar]);

  const showSuccess = useCallback((msg) => {
    setSuccessMessage(msg);
    setShowToast(true);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => {
      setShowToast(false);
      toastTimeoutRef.current = setTimeout(() => setSuccessMessage(""), 300);
    }, 3000);
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    const newErrors = {};
    const nameError = validateName(formData.name.trim());
    const emailError = validateEmail(formData.email.trim());
    if (nameError) newErrors.name = nameError;
    if (emailError) newErrors.email = emailError;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log("✅ Updated Profile:", formData);
    showSuccess("Profile updated successfully!");
    setErrors({});
  }, [formData, showSuccess]);

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 flex flex-col"
    >
      {successMessage && (
        <div
          className={`fixed top-5 right-5 text-white px-6 py-3 rounded-lg shadow-xl transition-opacity duration-300 z-50 ${
            showToast ? "opacity-100 bg-primary" : "opacity-0 pointer-events-none"
          }`}
          style={{ backgroundColor: Colors.primary }}
        >
          {successMessage}
        </div>
      )}

      <div className="flex items-start border-b pb-4 mb-6">
        <UserCircleIcon
          className="w-8 h-8 p-1.5 rounded-full mr-4 text-white flex-shrink-0"
          style={{ backgroundColor: Colors.primary }}
        />
        <div>
          <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
          <p className="text-sm text-gray-500">{section.description}</p>
        </div>
      </div>

      <div className="flex flex-col items-center mb-6">
        <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center border-2 border-gray-300">
          {avatar ? (
            <img
              src={avatar}
              alt="Profile Avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            <UserCircleIcon className="w-20 h-20 text-gray-400" />
          )}
        </div>
        <label
          className="mt-3 text-sm font-medium cursor-pointer hover:underline"
          style={{ color: Colors.primary }}
        >
          Change Avatar
          <input
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            className="hidden"
          />
        </label>
      </div>

      <div className="space-y-6 flex-1">
        <InputField
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          error={errors.name}
          primaryColor={Colors.primary}
        />
        <InputField
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email address"
          error={errors.email}
          primaryColor={Colors.primary}
        />
      </div>

      <button
        type="submit"
        className="mt-8 w-full py-3 px-4 rounded-xl text-white font-semibold transition duration-200 shadow-md hover:opacity-90 active:scale-[0.99]"
        style={{ backgroundColor: Colors.primary }}
      >
        Save Profile Changes
      </button>
    </form>
  );
};

export default ProfileForm;
