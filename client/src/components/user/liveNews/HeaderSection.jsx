import React from "react";
import { Colors, tabs } from "../../../utils/Data";

const Header = ({ activeTab, setActiveTab }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3">
      <div className="flex justify-center space-x-3 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab.toLowerCase())}
            style={
              activeTab === tab.toLowerCase()
                ? { backgroundColor: Colors.primary }
                : {}
            }
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200
              ${
                activeTab === tab.toLowerCase()
                  ? "text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Header;
