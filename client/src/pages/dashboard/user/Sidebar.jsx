// Sidebar.jsx
import React, { useState } from "react";
import {
  HiOutlineViewGrid as LayoutDashboard,
  HiOutlineNewspaper as Newspaper,
  HiOutlineLightningBolt as Rocket,
  HiOutlineCog as CogIcon, // ⚙️ Settings Icon
  HiOutlineMenu as MenuIcon,
  HiOutlineX as CloseIcon,
} from "react-icons/hi";
import { Colors } from "../../../utils/Data";
import logo from "../../../assets/logo/LOGO.png";

const Sidebar = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "News Management", icon: Newspaper },
    { name: "Promotions", icon: Rocket },
    { name: "Settings", icon: CogIcon }, // 👈 Added at the end
  ];

  return (
    <>
      {/* Hamburger button (mobile only) */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white shadow-md border border-gray-200"
        onClick={() => setIsOpen(true)}
        aria-label="Open Sidebar"
      >
        <MenuIcon className="w-6 h-6 text-gray-700" />
      </button>

      {/* Sidebar Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 h-screen bg-white shadow-xl z-50 
          flex flex-col transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"} 
          lg:translate-x-0 lg:static lg:w-64
          w-72 sm:w-64 rounded-r-2xl
        `}
      >
        {/* Top Logo + Close */}
        <div className="flex items-center justify-between px-4 py-6 border-b border-gray-200">
          <img src={logo} alt="App Logo" className="w-32 h-auto object-contain" />
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsOpen(false)}
            aria-label="Close Sidebar"
          >
            <CloseIcon className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 flex flex-col overflow-y-auto px-4 py-6 space-y-2">
          {menuItems.map((item) => {
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => {
                  setActiveTab(item.name);
                  setIsOpen(false); // close on mobile
                }}
                className={`
                  flex items-center space-x-3 p-3 rounded-xl transition duration-200 text-sm font-medium
                  ${isActive ? "text-white" : "text-gray-700 hover:bg-gray-100"}
                `}
                style={isActive ? { backgroundColor: Colors.primary } : {}}
              >
                <item.icon
                  className={`w-5 h-5 ${isActive ? "text-white" : "text-gray-500"}`}
                />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="mt-auto border-t border-gray-200 p-4 text-xs text-gray-400 text-center">
          © {new Date().getFullYear()} InvestInKenya
        </div>
      </div>
    </>
  );
};

export default Sidebar;
