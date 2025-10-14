import React, { useState } from "react";
import { FaRocket } from "react-icons/fa";
import {
  HiOutlineBriefcase,
  HiOutlineCog,
  HiOutlineNewspaper,
} from "react-icons/hi";
import { Colors, statsCardsData, upcomingEvents } from "../../../utils/Data";
import StatCard from "../../cards/dashboard/StatCard";
import NewsFormModal from "../../modal/NewsFormModal";
import PromotionFormModal from "../../modal/BusinessFormModal";
import { useNavigate } from "react-router-dom";

const DashboardContent = () => {
  const [isNewsModalOpen, setIsNewsModalOpen] = useState(false);
  const [isPromotionModalOpen, setIsPromotionModalOpen] = useState(false);
  const primaryColor = Colors.primary;
  const navigate = useNavigate();

  // 🔥 Navigate to target dashboard tab
  const handleReview = (type) => {
    const targetTab = type === "News" ? "News Management" : "Promotions";
    localStorage.setItem("adminActiveTab", targetTab);
    navigate("/user-dashboard", { state: { targetTab } });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-10 font-sans">
      {/* Header */}
      <header className="mb-8 sm:mb-10">
        <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-gray-900">
          Welcome Back 👋
        </h1>
        <p className="text-lg text-gray-500 mt-1">
          Quick overview of key metrics and recent system activity.
        </p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 mb-8 lg:grid-cols-4 gap-5">
        {statsCardsData.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* 🔥 Recent Activity */}
        <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-2xl shadow-2xl border border-gray-100 h-fit">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 border-b pb-4 border-gray-100">
            Recent Activity
          </h2>

          {/* Activity 1 - News */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-4 mb-4">
            <div className="flex items-center gap-3">
              <div
                className="p-3 rounded-xl shadow-md"
                style={{ backgroundColor: Colors.primary }}
              >
                <HiOutlineNewspaper className="text-white w-5 h-5" />
              </div>
              <div>
                <p className="text-gray-800 font-medium">
                  You added new <span className="font-semibold">News</span>
                </p>
                <span className="text-xs text-gray-400">Just now</span>
              </div>
            </div>

            <button
              onClick={() => handleReview("News")}
              className="mt-3 sm:mt-0 px-4 py-2 text-white text-sm font-semibold rounded-full shadow-md transition-all duration-200"
              style={{
                backgroundColor: Colors.primary,
              }}
            >
              Review News
            </button>
          </div>

          {/* Activity 2 - Promotion */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="p-3 rounded-xl shadow-md"
                style={{ backgroundColor: Colors.primary }}
              >
                <HiOutlineBriefcase className="text-white w-5 h-5" />
              </div>
              <div>
                <p className="text-gray-800 font-medium">
                  You added new{" "}
                  <span className="font-semibold">Business Promotion</span>
                </p>
                <span className="text-xs text-gray-400">Just now</span>
              </div>
            </div>

            <button
              onClick={() => handleReview("Promotion")}
              className="mt-3 sm:mt-0 px-4 py-2 text-white text-sm font-semibold rounded-full shadow-md transition-all duration-200"
              style={{
                backgroundColor: Colors.primary,
              }}
            >
              Review Promotion
            </button>
          </div>
        </div>

        {/* 🔥 Quick Actions + Upcoming Events */}
        <div className="lg:col-span-1 space-y-6">
          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              Quick Actions
            </h3>
            <div className="flex flex-col gap-4">
              <button
                className="w-full px-5 py-3 rounded-xl font-bold shadow-md hover:shadow-lg transition duration-200 transform hover:scale-[1.01]"
                style={{
                  backgroundColor: primaryColor,
                  color: "#fff",
                }}
                onClick={() => setIsNewsModalOpen(true)}
              >
                + Add New News
              </button>
              <button
                className="w-full px-5 py-3 rounded-xl font-bold shadow-md hover:shadow-lg transition duration-200 transform hover:scale-[1.01]"
                style={{
                  backgroundColor: primaryColor,
                  color: "#fff",
                }}
                onClick={() => setIsPromotionModalOpen(true)}
              >
                + Add Business Promotion
              </button>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              Upcoming Events
            </h3>
            <ul className="text-sm space-y-3 text-gray-600">
              {upcomingEvents.map((event, idx) => (
                <li key={idx} className="flex justify-between items-center">
                  <span className="font-medium">{event.name}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${event.color}`}
                  >
                    {event.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Modals */}
      <NewsFormModal
        isOpen={isNewsModalOpen}
        onClose={() => setIsNewsModalOpen(false)}
        onSubmit={(data) => console.log("News submitted:", data)}
      />
      <PromotionFormModal
        isOpen={isPromotionModalOpen}
        onClose={() => setIsPromotionModalOpen(false)}
        onSubmit={(data) => console.log("Promotion submitted:", data)}
      />
    </div>
  );
};

export default DashboardContent;
