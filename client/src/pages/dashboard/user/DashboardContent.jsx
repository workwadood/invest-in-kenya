import React, { useState } from 'react';
import { FaRocket } from 'react-icons/fa';
import { HiOutlineBriefcase as Briefcase, HiOutlineCog as Settings, HiOutlineNewspaper as Newspaper } from 'react-icons/hi';
import { Colors, statsCardsData } from '../../../utils/Data';
import StatCard from '../../../components/common/cards/StatCard';
import NewsFormModal from './NewsFormModal'; 
import PromotionFormModal from './BusinessFormModal';

// --- Activity Item Component ---
const ActivityItem = ({ icon: Icon, title, time, iconClass }) => (
  <div className="flex space-x-3 sm:space-x-4 p-3 sm:p-4 border-b last:border-b-0 border-gray-100 hover:bg-gray-50 rounded-lg">
    <div className={`p-2 rounded-lg flex-shrink-0 ${iconClass}`}>
      <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
    </div>
    <div>
      <p className="text-sm font-semibold text-gray-800">{title}</p>
      <time className="text-xs text-gray-400 block mt-1">{time}</time>
    </div>
  </div>
);

// --- Main Dashboard Content ---
const DashboardContent = () => {
  const [isNewsModalOpen, setIsNewsModalOpen] = useState(false);
  const [isPromotionModalOpen, setIsPromotionModalOpen] = useState(false);

  const activityData = [
    { icon: Briefcase, title: "New investment 'Nairobi Tech Hub' added.", time: "2 hours ago", iconClass: "bg-indigo-500" },
    { icon: FaRocket, title: "Promotion 'Export Ready Program' pending.", time: "3 days ago", iconClass: "bg-yellow-500" },
    { icon: Settings, title: "System update completed.", time: "2 weeks ago", iconClass: "bg-gray-500" },
    { icon: Newspaper, title: "News 'Kenya's Economic Outlook' published.", time: "Yesterday", iconClass: "bg-green-500" },
  ];

  return (
    <div className="p-3 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {statsCardsData.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <button 
          className="text-white px-4 sm:px-5 py-2 rounded-lg font-semibold shadow transition text-sm sm:text-base"
          style={{ backgroundColor: Colors.primary }}
          onClick={() => setIsNewsModalOpen(true)}
        >
          + Add New News
        </button>
        <button 
          className="text-white px-4 sm:px-5 py-2 rounded-lg font-semibold shadow transition text-sm sm:text-base"
          style={{ backgroundColor: Colors.primary }}
          onClick={() => setIsPromotionModalOpen(true)}
        >
          + Add Business Promotion
        </button>
      </div>

      {/* News Modal */}
      <NewsFormModal 
        isOpen={isNewsModalOpen} 
        onClose={() => setIsNewsModalOpen(false)} 
        onSubmit={(data) => console.log("News submitted:", data)} 
      />

      {/* Promotion Modal */}
      <PromotionFormModal 
        isOpen={isPromotionModalOpen} 
        onClose={() => setIsPromotionModalOpen(false)} 
        onSubmit={(data) => console.log("Promotion submitted:", data)} 
      />

      {/* Recent Activity */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-md border border-gray-100">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">
          Recent Activity
        </h2>
        <div className="space-y-2">
          {activityData.map((item, idx) => (
            <ActivityItem key={idx} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardContent;
