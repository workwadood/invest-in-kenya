import React from "react";
import { Colors, tabs } from "../../../utils/Data";

const Header = ({ activeTab, setActiveTab }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-6">
      <div
        className="
          flex 
          justify-start lg:justify-center 
          space-x-3 
          whitespace-nowrap 
          overflow-x-auto xl:overflow-visible  /* 👈 scrolls on mobile + tablet */
          scrollbar-hide 
          scroll-smooth 
          border-b 
          border-gray-100 
          pb-2 
          touch-pan-x 
          [-webkit-overflow-scrolling:touch]   /* 👈 iPad fix for momentum scroll */
        "
      >
        {tabs.map((tab) => {
          const tabKey = tab.toLowerCase();
          const isActive = activeTab === tabKey;

          return (
            <button
              key={tabKey}
              onClick={() => setActiveTab(tabKey)}
              aria-pressed={isActive}
              aria-current={isActive ? "page" : undefined}
              style={isActive ? { backgroundColor: Colors.primary } : {}}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[${Colors.primary}] ${
                isActive
                  ? "text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Header;
