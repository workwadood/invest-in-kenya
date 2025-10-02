import React, { useState } from "react";
import { UserCircleIcon, KeyIcon } from "@heroicons/react/24/outline";
import { Colors } from "../../../utils/Data"; // using your global Colors

const Settings = () => {
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "johndoe@gmail.com",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [avatar, setAvatar] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      alert("New password and confirm password do not match!");
      return;
    }
    if (formData.newPassword && formData.newPassword.length < 8) {
      alert("Password must be at least 8 characters long!");
      return;
    }

    console.log("Updated Settings:", formData);
    setFormData((prev) => ({
      ...prev,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    }));
  };

  // Reusable Input
  const InputField = ({
    label,
    name,
    type = "text",
    value,
    onChange,
    placeholder,
    isRequired = false,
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
        required={isRequired}
        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 
                   focus:border-primary focus:ring-1 focus:ring-primary
                   placeholder-gray-400 transition duration-150 ease-in-out"
        style={{ "--tw-ring-color": Colors.primary, "--tw-border-color": Colors.primary }}
      />
    </div>
  );

  // Section Header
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
      {/* Header */}
      <header className="mb-8 pb-4 border-b border-gray-300">
        <h1 className="text-2xl font-extrabold text-gray-900">Account Settings</h1>
        <p className="text-gray-500 mt-1">
          Manage your profile, security, and preferences.
        </p>
      </header>

      {/* Two Equal Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 flex flex-col">
          <SectionHeader
            icon={UserCircleIcon}
            title="Personal Profile"
            description="Update your name and primary contact details."
          />

          {/* Avatar */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
              {avatar ? (
                <img
                  src={avatar}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <UserCircleIcon className="w-20 h-20 text-gray-400" />
              )}
            </div>
            <label className="mt-3 text-sm text-primary cursor-pointer hover:underline">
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
              isRequired
            />
            <InputField
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              isRequired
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

        {/* Security */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 flex flex-col"
        >
          <SectionHeader
            icon={KeyIcon}
            title="Account Security"
            description="Use a strong, unique password to protect your account."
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
            />
            <InputField
              label="New Password"
              name="newPassword"
              type="password"
              value={formData.newPassword}
              onChange={handleChange}
              placeholder="Enter new password (min. 8 characters)"
              isRequired
            />
            <InputField
              label="Confirm New Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm new password"
              isRequired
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
