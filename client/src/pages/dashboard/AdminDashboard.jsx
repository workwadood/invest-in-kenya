import React, { useState, useEffect } from "react";
import Header from "../../components/common/Dashboard/Header";
import Sidebar from "../../components/common/Dashboard/Sidebar";
import AdminDashboardContent from "../../components/dashboard/adminDashboard/AdminDashboardContent";
import ReviewNews from "../../components/dashboard/adminDashboard/ReviewNews";
import ReviewBusinessPromotion from "../../components/dashboard/adminDashboard/ReviewBusinessPromotion";
import AdminSettings from "../../components/dashboard/adminDashboard/AdminSettings";
import { admin, adminMenu } from "../../utils/Data";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("adminActiveTab") || "Dashboard";
  });

  useEffect(() => {
    localStorage.setItem("adminActiveTab", activeTab);
  }, [activeTab]);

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

        {/* Dynamic Tab Rendering */}
        {activeTab === "Dashboard" && <AdminDashboardContent />}
        {activeTab === "Review News" && <ReviewNews />}
        {activeTab === "Review Promotion" && <ReviewBusinessPromotion />}
        {activeTab === "Settings" && <AdminSettings />}
      </div>
    </div>
  );
};

export default AdminDashboard;
