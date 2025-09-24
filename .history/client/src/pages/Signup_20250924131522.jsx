New

Share




New Chat
158 lines

import React, { useState } from "react";
const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Sign Up Data:", formData);
    // Add sign-up logic here
  };
  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Side - Form */}
      <div className="w-1/2 flex flex-col items-start justify-center px-24 py-16 space-y-8">
        <h1 className="text-4xl font-extrabold text-black">Create Your Account</h1>
        <p className="text-xl font-semibold text-gray-600">Join invest in Kenya today</p>
        {/* Sign up tab */}
        <div className="w-full bg-gray-200 rounded-full p-2 mb-6 flex justify-center">
          <button className="bg-white text-gray-600 font-medium rounded-full py-2 px-12">
            Sign up
          </button>
