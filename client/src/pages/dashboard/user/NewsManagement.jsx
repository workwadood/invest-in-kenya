import React, { useState } from "react";
import NewsFormModal from "./NewsFormModal";
import { PlusIcon } from "@heroicons/react/24/outline";
// Assuming Colors, statsCardsData, and statusColors are defined in your data files
import { Colors, statsCardsData, statusColors } from "../../../utils/Data"; 
import StatCard from "../../../components/common/cards/StatCard"; // Import the reusable StatCard

const NewsManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Enhanced news data for a richer UI
  const [newsList, setNewsList] = useState([
    { title: "Kenya's Economic Outlook: Growth Projections for 2026", category: "Economy", status: "Published", author: "Jane Doe", date: "2025-10-01" },
    { title: "New Initiatives to Boost Local Tourism Sector", category: "Tourism", status: "Rejected", author: "John Smith", date: "2025-09-28" },
    { title: "Drafting Policy on Digital Infrastructure Expansion", category: "General", status: "Draft", author: "System Auto-save", date: "2025-10-02" },
    { title: "Cabinet Approves New Education Reform Bill", category: "Policy", status: "Pending Review", author: "Admin", date: "2025-09-25" },
  ]);

  const handleAddNews = (newsData) => {
    const newSimpleNews = {
      title: newsData.title,
      category: newsData.category,
      status: "Draft",
      author: "New User", // Default author for new entries
      date: new Date().toISOString().slice(0, 10),
    };
    // Add the new news article to the top of the list
    setNewsList([newSimpleNews, ...newsList]);
    setIsModalOpen(false);
  };

  // --- UI Enhancements ---
  const primaryColor = Colors.primary || "#10B981"; // Defaulting to a nice Emerald green
  
  // Custom status color map for a professional look
  const getStatusColorClasses = (status) => {
    switch (status) {
      case "Published":
        return "bg-green-100 text-green-800 ring-1 ring-inset ring-green-200";
      case "Pending Review":
        return "bg-yellow-100 text-yellow-800 ring-1 ring-inset ring-yellow-200";
      case "Draft":
        return "bg-gray-100 text-gray-800 ring-1 ring-inset ring-gray-200";
      case "Rejected":
        return "bg-red-100 text-red-800 ring-1 ring-inset ring-red-200";
      default:
        // Use the passed statusColors or a professional default
        return statusColors[status] || "bg-indigo-100 text-indigo-800 ring-1 ring-inset ring-indigo-200"; 
    }
  };
  
  // Custom category color map for tags
  const getCategoryColorClasses = (category) => {
    switch (category) {
        case "Economy": return "bg-blue-50 text-blue-700 ring-blue-500/50";
        case "Tourism": return "bg-teal-50 text-teal-700 ring-teal-500/50";
        case "Policy": return "bg-purple-50 text-purple-700 ring-purple-500/50";
        default: return "bg-gray-50 text-gray-700 ring-gray-500/50";
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 w-full max-w-8xl mx-auto min-h-screen bg-gray-50 font-sans">
      
      <header className="mb-8 border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-gray-900">
          Content Hub: News Articles
        </h1>
        <p className="text-lg text-gray-500 mt-1">
          Manage, review, and publish news content across all categories.
        </p>
      </header>
      
      {/* Stats Cards Row - **NO CHANGES TO STATCARD FUNCTIONALITY** */}
      <div className="grid grid-cols-1 mb-10 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-5">
        {statsCardsData.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* --- Section Divider: Article List & Action --- */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          News Articles ({newsList.length})
        </h2>
        
        {/* Action Button - Prominent, clean design */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 rounded-lg shadow-lg font-semibold text-base flex items-center gap-2 transition duration-150 ease-in-out transform hover:scale-[1.02] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-opacity-50"
          style={{ backgroundColor: primaryColor, color: "#fff", borderColor: primaryColor, "--tw-ring-color": primaryColor }}
        >
          <PlusIcon className="w-5 h-5" /> 
          Create New Article
        </button>
      </div>

      {/* Category Highlight - Refined as a quick filter/summary card */}
      <div className="bg-white p-4 rounded-xl shadow-md border border-gray-100 mb-8">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-700">Featured Topic: Kenya's Economic Outlook</h3>
          <span
            className={`inline-flex items-center rounded-lg px-3 py-1 text-sm font-semibold ring-1 ring-inset ${getCategoryColorClasses("Economy")}`}
          >
            Economy
          </span>
        </div>
      </div>

      {/* News List - Magazine/Table style with more info displayed */}
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
        
        {/* List Header (Desktop) */}
        <div className="hidden md:flex justify-between items-center px-6 py-3 border-b border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
            <div className="flex-1 min-w-0">Article Title</div>
            <div className="w-24 text-center">Status</div>
            <div className="w-24 text-center">Category</div>
            <div className="w-28 text-right">Date</div>
        </div>
        
        {newsList.length === 0 ? (
          <div className="p-10 text-center text-gray-500 text-lg">
            <p className="mb-2">No news articles found.</p>
            <p>Use the **Create New Article** button to start writing!</p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {newsList.map((news, idx) => (
              <li 
                key={idx}
                className="flex justify-between items-center gap-4 px-6 py-4 transition duration-150 ease-in-out border-b hover:bg-gray-50 cursor-pointer"
                onClick={() => console.log("Viewing news article:", news.title)}
              >
                {/* Title & Author Group */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-base text-gray-900 truncate">
                    {news.title}
                  </p>
                  <p className="text-sm text-gray-500 mt-0.5 truncate">
                    Author: {news.author}
                  </p>
                </div>
                
                {/* Status Badge */}
                <span
                  className={`hidden md:block w-24 text-center px-3 py-1.5 text-xs font-medium rounded-full whitespace-nowrap ${getStatusColorClasses(news.status)}`}
                >
                  {news.status}
                </span>

                {/* Category Badge */}
                <span
                  className={`hidden md:block w-24 text-center px-3 py-1.5 text-xs font-medium rounded-full whitespace-nowrap ring-1 ring-inset ${getCategoryColorClasses(news.category)}`}
                >
                  {news.category}
                </span>
                
                {/* Date */}
                <div className="text-right w-28">
                    <p className="text-sm text-gray-700 font-medium">{news.date}</p>
                    <p className="text-xs text-gray-400 mt-0.5 md:hidden">({news.status})</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* News Modal - Remains unchanged */}
      <NewsFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddNews}
      />
    </div>
  );
};

export default NewsManagement;