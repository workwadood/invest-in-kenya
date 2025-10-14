import React, { useState, useEffect } from "react";
import Sidebar from "../../components/common/Dashboard/Sidebar";
import Header from "../../components/common/Dashboard/Header";
import DashboardContent from "../../components/dashboard/userDashboard/DashboardContent";
import NewsManagement from "../../components/dashboard/userDashboard/NewsManagement";
import Promotions from "../../components/dashboard/userDashboard/Promotions";
import Setting from "../../components/dashboard/userDashboard/Setting";
import { user, userMenu } from "../../utils/Data";
import { useLocation, useNavigate } from "react-router-dom";

const UserDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("adminActiveTab") || "Dashboard";
  });

  useEffect(() => {
    if (location.state?.targetTab) {
      const target = location.state.targetTab;
      setActiveTab(target);
      localStorage.setItem("adminActiveTab", target);

      navigate(location.pathname, { replace: true });
    }
  }, [location.state, location.pathname, navigate]);

  useEffect(() => {
    localStorage.setItem("adminActiveTab", activeTab);
  }, [activeTab]);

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
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        menuItems={userMenu}
      />
      <div className="flex-1 flex flex-col">
        <Header
          title="User Dashboard"
          user={user}
          menuItems={[{ label: "Logout", href: "/logout", color: "red" }]}
        />
        {renderContent()}
      </div>
    </div>
  );
};

export default UserDashboard;
