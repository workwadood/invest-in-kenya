import React, { useState } from "react";
import { UserCircleIcon, KeyIcon } from "@heroicons/react/24/outline";
import {
  Colors,
  defaultSettingsData,
  settingsSections,
} from "../../../utils/Data";
import {
  validateName,
  validateEmail,
  validatePasswords,
} from "../../../utils/validation";

const Settings = () => {
  const [formData, setFormData] = useState(defaultSettingsData);
  const [avatar, setAvatar] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // clear field error on change
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) setAvatar(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nameError = validateName(formData.name);
    const emailError = validateEmail(formData.email);
    const passwordError = validatePasswords(formData);

    const newErrors = {};
    if (nameError) newErrors.name = nameError;
    if (emailError) newErrors.email = emailError;
    if (passwordError) newErrors.password = passwordError;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log("✅ Updated Settings:", formData);
    setFormData({
      ...defaultSettingsData,
      name: formData.name,
      email: formData.email,
    });
    setErrors({});
  };

  const InputField = ({
    label,
    name,
    type = "text",
    value,
    onChange,
    placeholder,
    isRequired,
    error,
  }) => (
    <div className="flex flex-col space-y-1">
      <label htmlFor={name} className="text-sm font-medium text-gray-700">
        {label} {isRequired && <span className="text-red-500">*</span>}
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
          "--tw-ring-color": error ? "#ef4444" : Colors.primary,
          "--tw-border-color": error ? "#ef4444" : Colors.primary,
        }}
      />
      {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
    </div>
  );

  const SectionHeader = ({ icon: Icon, title, description }) => (
    <div className="flex items-start border-b pb-4 mb-6">
      <Icon
        className="w-8 h-8 p-1.5 rounded-full mr-4 text-white"
        style={{ backgroundColor: Colors.primary }}
      />
      <div>
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
    </div>
  );

  return (
    <div className="p-6 w-full max-w-8xl mx-auto min-h-screen bg-gray-50 font-sans">
      <header className="mb-8 pb-4 border-b border-gray-300">
        <h1 className="text-2xl font-extrabold text-gray-900">Account Settings</h1>
        <p className="text-gray-500 mt-1">
          Manage your profile, security, and preferences.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Section */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 flex flex-col">
          <SectionHeader
            icon={UserCircleIcon}
            title={settingsSections.profile.title}
            description={settingsSections.profile.description}
          />

          <div className="flex flex-col items-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
              {avatar ? (
                <img src={avatar} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <UserCircleIcon className="w-20 h-20 text-gray-400" />
              )}
            </div>
            <label className="mt-3 text-sm text-primary cursor-pointer hover:underline">
              Change Avatar
              <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
            </label>
          </div>

          <div className="space-y-6 flex-1">
            <InputField
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              isRequired
              error={errors.name}
            />
            <InputField
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              isRequired
              error={errors.email}
            />
          </div>

          <button
            onClick={handleSubmit}
            className="mt-6 w-full py-3 px-4 rounded-xl text-white font-semibold transition duration-200 shadow-md"
            style={{ backgroundColor: Colors.primary }}
          >
            Save Profile Changes
          </button>
        </div>

        {/* Security Section */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 flex flex-col"
        >
          <SectionHeader
            icon={KeyIcon}
            title={settingsSections.security.title}
            description={settingsSections.security.description}
          />

          <div className="space-y-6 flex-1">
            <InputField
              label="Current Password"
              name="currentPassword"
              type="password"
              value={formData.currentPassword}
              onChange={handleChange}
              placeholder="Enter current password"
              isRequired
              error={errors.password}
            />
            <InputField
              label="New Password"
              name="newPassword"
              type="password"
              value={formData.newPassword}
              onChange={handleChange}
              placeholder="Enter new password (min. 8 characters)"
              isRequired
              error={errors.password}
            />
            <InputField
              label="Confirm New Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm new password"
              isRequired
              error={errors.password}
            />
          </div>

          <button
            type="submit"
            className="mt-6 w-full py-3 px-4 rounded-xl text-white font-semibold transition duration-200 shadow-md"
            style={{ backgroundColor: Colors.primary }}
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default Settings;
