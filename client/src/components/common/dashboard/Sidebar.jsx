import React, { useState, useEffect } from "react";
import {
  HiOutlineMenu as MenuIcon,
  HiOutlineX as CloseIcon,
} from "react-icons/hi";
import { Colors } from "../../../utils/Data";
import logo from "../../../assets/logo/LOGO.png";

const Sidebar = ({ activeTab, setActiveTab, menuItems }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Close sidebar with ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* Hamburger Button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white shadow-md border border-gray-200 active:scale-95 transition-transform duration-150"
        onClick={() => setIsOpen(true)}
        aria-label="Open Sidebar"
      >
        <MenuIcon className="w-6 h-6 text-gray-700" />
      </button>

      {/* Backdrop Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden animate-fadeIn"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-screen bg-white shadow-xl z-50 
          flex flex-col transform transition-transform duration-300 ease-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} 
          lg:translate-x-0 lg:static lg:w-64
          w-72 sm:w-64 rounded-r-2xl
        `}
      >
        {/* Header Section */}
        <div className="flex justify-between items-center px-12 py-6 border-b border-gray-200">
          <img
            src={logo}
            alt="App Logo"
            className="w-32 h-auto object-contain select-none"
          />
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 active:scale-95 transition-transform"
            onClick={() => setIsOpen(false)}
            aria-label="Close Sidebar"
          >
            <CloseIcon className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Menu Section */}
        <nav
          className="
            flex-1 flex flex-col overflow-y-auto px-4 py-6 space-y-2
            scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent
          "
        >
          {menuItems.map((item) => {
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => {
                  setActiveTab(item.name);
                  setIsOpen(false);
                }}
                className={`
                  flex items-center space-x-3 p-3 rounded-xl text-sm font-medium
                  transition duration-200 w-full text-left
                  ${
                    isActive
                      ? "text-white shadow-md"
                      : "text-gray-700 hover:bg-gray-100"
                  }
                `}
                style={isActive ? { backgroundColor: Colors.primary } : {}}
              >
                <item.icon
                  className={`w-5 h-5 ${
                    isActive ? "text-white" : "text-gray-500"
                  }`}
                />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Section */}
        <div className="mt-auto border-t border-gray-200 p-4 text-xs text-gray-400 text-center select-none">
          © {new Date().getFullYear()} InvestInKenya
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
