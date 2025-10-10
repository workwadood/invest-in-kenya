import React from "react";
import { AdminstatsData, pendingItemsData, Colors } from "../../../utils/Data";

const AdminDashboardContent = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8 lg:p-10 transition-all duration-300">
      {/* 🏷️ Page Title */}
      <h1 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 sm:mb-8 text-center sm:text-left">
        Admin Dashboard
      </h1>

      {/* 📊 Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10">
        {AdminstatsData.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-5 sm:p-6 rounded-2xl shadow-lg border border-gray-100 
              transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
          >
            <div className="flex items-center justify-between flex-wrap gap-3">
              {/* Icon */}
              <div
                className="p-3 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: stat.color || Colors.primary }}
              >
                <stat.icon size={26} style={{ color: "#fff" }} />
              </div>

              {/* Value */}
              <p className="text-2xl sm:text-3xl font-extrabold text-gray-800 leading-tight">
                {stat.value}
              </p>
            </div>
            <h4 className="text-xs sm:text-sm font-medium text-gray-500 mt-4 uppercase tracking-wider text-center sm:text-left">
              {stat.title}
            </h4>
          </div>
        ))}
      </div>

      {/* ⚡ Pending Items Section */}
      <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-lg border border-gray-100 transition-all duration-300">
        <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-5 sm:mb-6 text-center sm:text-left">
          Action Center & Recent Activity
        </h2>

        {pendingItemsData.length === 0 ? (
          <p className="text-gray-500 text-center py-6 text-sm sm:text-base">
            🎉 No pending actions — everything looks great!
          </p>
        ) : (
          <div className="space-y-4">
            {pendingItemsData.map((item, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-center justify-between 
                  border-b border-gray-100 pb-4 sm:py-4 last:border-0 last:pb-0
                  hover:bg-gray-50 transition-all duration-200 rounded-lg"
              >
                {/* Left Section */}
                <div className="flex-1 min-w-0 pr-0 sm:pr-4 mb-3 sm:mb-0">
                  <p className="text-gray-800 truncate font-medium text-sm sm:text-base">
                    {item.text}
                  </p>
                  <div className="flex flex-wrap items-center mt-1 gap-2">
                    <span
                      className="text-xs font-semibold px-2.5 py-0.5 rounded-full capitalize"
                      style={{
                        backgroundColor: Colors.light,
                        color: Colors.dark,
                      }}
                    >
                      {item.type}
                    </span>
                    <span className="text-xs text-gray-500">{item.time}</span>
                  </div>
                </div>

                {/* Right Section */}
                {item.type !== "System" && (
                  <button
                    className="w-full sm:w-auto px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium rounded-full shadow-md 
                      transition-all duration-200 transform hover:scale-[1.05] hover:shadow-lg focus:outline-none"
                    style={{
                      backgroundColor: Colors.primary,
                      color: "#fff",
                    }}
                  >
                    {item.type === "News"
                      ? "Review News"
                      : item.type === "Promotion"
                      ? "Review Promotion"
                      : "Review"}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboardContent;
