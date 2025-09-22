import React from 'react';

const Header = ({ activeTab, setActiveTab }) => {
  const tabs = ['Counties', 'Health', 'Business', 'Education', 'Agriculture', 'Technology', 'Tourism', 'Economy'];

  return (
    <div className="w-full max-w-7xl bg-white rounded-xl shadow-sm p-2">
      <div className="flex justify-start space-x-2 sm:space-x-4 md:space-x-6 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab.toLowerCase())}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200
              ${activeTab === tab.toLowerCase() ? 'bg-blue-600 text-white shadow-md' : 'text-gray-700 hover:bg-gray-100'}`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Header;
