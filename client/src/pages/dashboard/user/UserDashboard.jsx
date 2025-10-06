import React, { useState, useEffect } from "react";
import {
  HiOutlineViewGrid as LayoutDashboard,
  HiOutlineNewspaper as Newspaper,
  HiOutlineLightningBolt as Rocket,
  HiOutlineCog as CogIcon
} from "react-icons/hi";
import Sidebar from "./Sidebar";
import Header from "./Header";
import DashboardContent from "./DashboardContent";
import NewsManagement from "./NewsManagement";
import Promotions from "./Promotions";
import Setting from "./Setting";

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState(() => {
    // Check localStorage for previously active tab, fallback to Dashboard
    return localStorage.getItem("activeTab") || "Dashboard";
  });

  // Save activeTab to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("activeTab", activeTab);
  }, [activeTab]);

  const userMenu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "News Management", icon: Newspaper },
    { name: "Promotions", icon: Rocket },
    { name: "Settings", icon: CogIcon },
  ];
  const user = {
    name: "Rida Khan",
    email: "rida@example.com",
    avatar: "https://i.pravatar.cc/100?img=5",
  };

  const renderContent = () => {
    switch (activeTab) {
      case "Dashboard":
        return <DashboardContent />;
      case "News Management":
        return <NewsManagement />;
      case "Promotions":
        return <Promotions />;
      case "Settings":
        return <Setting />;
      default:
        return <DashboardContent />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-inter">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} menuItems={userMenu} />
      <div className="flex-1 flex flex-col">
        <Header
          title="User Dashboard"
          user={user}
          menuItems={[
            { label: "Logout", href: "/logout", color: "red" },
          ]}
        />

        {renderContent()}
      </div>
    </div>
  );
};

export default UserDashboard;
