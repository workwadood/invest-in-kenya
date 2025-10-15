import React from "react";
import { UserCircleIcon, KeyIcon } from "@heroicons/react/24/outline";
import { Colors, settingsSections } from "../../../utils/Data";
import ProfileForm from "./ProfileForm";
import PasswordForm from "./PasswordForm";

const Settings = () => {
  return (
    <div className="p-6 w-full max-w-8xl mx-auto min-h-screen bg-gray-50 font-sans">
      <header className="mb-8 pb-4 border-b border-gray-300">
        <h1 className="text-2xl font-extrabold text-gray-900">
          Account Settings
        </h1>
        <p className="text-gray-500 mt-1">
          Manage your profile, security, and preferences.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ProfileForm section={settingsSections.profile} />
        <PasswordForm section={settingsSections.security} />
      </div>
    </div>
  );
};

export default Settings;
