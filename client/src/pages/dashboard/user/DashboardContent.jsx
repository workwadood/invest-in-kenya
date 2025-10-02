import React, { useState } from 'react';
import { FaRocket } from 'react-icons/fa';
import { HiOutlineBriefcase as Briefcase, HiOutlineCog as Settings, HiOutlineNewspaper as Newspaper } from 'react-icons/hi';
import { Colors, statsCardsData } from '../../../utils/Data';
import StatCard from '../../../components/common/cards/StatCard';
import NewsFormModal from './NewsFormModal'; 
import PromotionFormModal from './BusinessFormModal';

// Set a clean, professional primary color for consistent styling
const primaryColor = Colors.primary || '#4F46E5'; // Defaulting to a strong Indigo

// --- Activity Item Component (Enhanced Styling) ---
const ActivityItem = ({ icon: Icon, title, time, iconClass }) => (
  <div className="flex items-start space-x-4 p-3 sm:p-4 rounded-xl transition duration-200 ease-in-out hover:bg-indigo-50/50 cursor-pointer border-b border-gray-100 last:border-b-0">
    <div className={`p-3 rounded-xl flex-shrink-0 ${iconClass} shadow-lg`}>
      <Icon className="w-5 h-5 text-white" />
    </div>
    <div className="flex-grow">
      <p className="text-base font-medium text-gray-800 leading-snug">{title}</p>
      <time className="text-xs text-gray-400 block mt-1">{time}</time>
    </div>
    {/* Visual indicator (optional arrow) */}
    <span className="text-gray-300 transition duration-300 group-hover:text-gray-500 hidden sm:block">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
    </span>
  </div>
);

// --- Main Dashboard Content (Enhanced Layout) ---
const DashboardContent = () => {
  const [isNewsModalOpen, setIsNewsModalOpen] = useState(false);
  const [isPromotionModalOpen, setIsPromotionModalOpen] = useState(false);

  const activityData = [
    { icon: Briefcase, title: "New investment 'Nairobi Tech Hub' added.", time: "2 hours ago", iconClass: "bg-indigo-600" },
    { icon: FaRocket, title: "Promotion 'Export Ready Program' pending.", time: "3 days ago", iconClass: "bg-yellow-600" },
    { icon: Settings, title: "System update completed.", time: "2 weeks ago", iconClass: "bg-slate-600" },
    { icon: Newspaper, title: "News 'Kenya's Economic Outlook' published.", time: "Yesterday", iconClass: "bg-green-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-10 font-sans">
      
      <header className="mb-8 sm:mb-10">
        <h1 className="text-2xl sm:text-2xl font-extrabold leading-tight tracking-tight text-gray-900">
          Welcome Back 👋
        </h1>
        <p className="text-lg text-gray-500 mt-1">
          Quick overview of key metrics and recent system activity.
        </p>
      </header>
      
      {/* Stats Cards Row - **NO CHANGES TO STATCARD FUNCTIONALITY** */}
      <div className="grid grid-cols-1 mb-8 sm:mb-10 lg:grid-cols-4 xl:grid-cols-4 gap-5">
        {statsCardsData.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        
        {/* Recent Activity Card (2/3 width on large screens) */}
        <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-2xl shadow-2xl border border-gray-100 h-fit">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 border-b pb-4 border-gray-100">
                Recent Activity
            </h2>
            <div className="divide-y divide-gray-50">
                {activityData.map((item, idx) => (
                    <ActivityItem key={idx} {...item} />
                ))}
            </div>
            
            <div className='mt-6 pt-4 border-t border-gray-100'>
                <a href="#" className="text-sm font-semibold hover:text-indigo-600 transition" style={{ color: primaryColor }}>
                    View All Activities &rarr;
                </a>
            </div>
        </div>
        
        {/* Action Buttons & Quick Links (1/3 width on large screens) */}
        <div className="lg:col-span-1 space-y-6">
            
            {/* Action Buttons Card */}
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Quick Actions</h3>
                <div className="flex flex-col gap-4">
                    <button 
                        className="w-full px-5 py-3 rounded-xl font-bold shadow-md transition duration-200 ease-in-out transform hover:scale-[1.01] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-opacity-50"
                        style={{ backgroundColor: primaryColor, color: "#fff", "--tw-ring-color": primaryColor }}
                        onClick={() => setIsNewsModalOpen(true)}
                    >
                        + Add New News
                    </button>
                    <button 
                        className="w-full px-5 py-3 rounded-xl font-bold shadow-md transition duration-200 ease-in-out transform hover:scale-[1.01] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-opacity-50"
                        style={{ backgroundColor: primaryColor, color: "#fff", "--tw-ring-color": primaryColor }}
                        onClick={() => setIsPromotionModalOpen(true)}
                    >
                        + Add Business Promotion
                    </button>
                </div>
            </div>

            {/* Placeholder for Quick Links / Upcoming Events */}
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Upcoming Events</h3>
                <ul className='text-sm space-y-3 text-gray-600'>
                    <li className='flex justify-between items-center'><span className='font-medium'>Policy Review Meeting</span> <span className='text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full'>Oct 15</span></li>
                    <li className='flex justify-between items-center'><span className='font-medium'>Q4 Budget Finalization</span> <span className='text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full'>Nov 01</span></li>
                </ul>
            </div>
            
        </div>
        
      </div>

      {/* Modals */}
      <NewsFormModal 
        isOpen={isNewsModalOpen} 
        onClose={() => setIsNewsModalOpen(false)} 
        onSubmit={(data) => console.log("News submitted:", data)} 
      />
      <PromotionFormModal 
        isOpen={isPromotionModalOpen} 
        onClose={() => setIsPromotionModalOpen(false)} 
        onSubmit={(data) => console.log("Promotion submitted:", data)} 
      />
    </div>
  );
};

export default DashboardContent;