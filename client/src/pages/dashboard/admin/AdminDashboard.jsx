import React, { useState, useEffect } from "react";
import {
  HiOutlineViewGrid as LayoutDashboard,
  HiOutlineNewspaper as NewsIcon,
  HiOutlineLightningBolt as PromotionIcon,
  HiOutlineCog as CogIcon,
} from "react-icons/hi";
import Header from "../user/Header";
import Sidebar from "../user/Sidebar";
import AdminDashboardContent from "./AdminDashboardContent";
import ReviewNews from "./ReviewNews";
import ReviewBusinessPromotion from "./ReviewBusinessPromotion";
import AdminSettings from "./AdminSettings";

const AdminDashboard = () => {
  // ✅ Initialize directly from localStorage (no flash of Dashboard)
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("adminActiveTab") || "Dashboard";
  });

  // Save tab whenever it changes
  useEffect(() => {
    localStorage.setItem("adminActiveTab", activeTab);
  }, [activeTab]);

  const admin = {
    name: "Rida Khan",
    email: "rida@example.com",
    avatar: "https://i.pravatar.cc/100?img=5",
  };

  const adminMenu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Review News", icon: NewsIcon },
    { name: "Review Promotion", icon: PromotionIcon },
    { name: "Settings", icon: CogIcon },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex font-inter">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        menuItems={adminMenu}
      />

      <div className="flex-1 flex flex-col">
        <Header
          title={activeTab}
          user={admin}
          menuItems={[{ label: "Logout", href: "/logout", color: "red" }]}
        />

        {/* Content */}
        {activeTab === "Dashboard" && <AdminDashboardContent />}
        {activeTab === "Review News" && <ReviewNews />}
        {activeTab === "Review Promotion" && <ReviewBusinessPromotion />}
        {activeTab === "Settings" && <AdminSettings />}
      </div>
    </div>
  );
};

export default AdminDashboard;
