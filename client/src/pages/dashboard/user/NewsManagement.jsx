import React, { useState } from "react";
import NewsFormModal from "./NewsFormModal";
import { PlusIcon } from "@heroicons/react/24/outline";
import { Colors, statsCardsData,statusColors } from "../../../utils/Data";
import StatCard from "../../../components/common/cards/StatCard"; // Import the reusable StatCard



const NewsManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newsList, setNewsList] = useState([
    { title: "Economy", category: "Economy", status: "Published" },
    { title: "Tourism", category: "Tourism", status: "Rejected" },
    { title: "Draft", category: "General", status: "Draft" },
  ]);

  const handleAddNews = (newsData) => {
    const newSimpleNews = {
      title: newsData.title,
      category: newsData.category,
      status: "Draft",
    };
    setNewsList([newSimpleNews, ...newsList]);
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 w-full max-w-8xl mx-auto min-h-screen bg-gray-50 font-sans">
      
      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 mb-12 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {statsCardsData.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Category Highlight */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm mb-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Category</h2>
        <div className="flex justify-between items-center py-3 px-0 border-t border-gray-200">
          <p className="font-normal text-gray-800">Kenya's Economic Outlook</p>
          <span
            className="px-3 py-1 text-sm font-medium rounded"
            style={{ backgroundColor: Colors.primary, color: "#fff" }}
          >
            Economy
          </span>
        </div>
      </div>

      {/* News List */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm divide-y divide-gray-200">
        {newsList.length === 0 ? (
          <div className="p-4 text-center text-gray-500">No news articles to display.</div>
        ) : (
          newsList.map((news, idx) => (
            <div 
              key={idx} 
              className="flex justify-between items-center px-6 py-4 cursor-pointer hover:bg-gray-50 transition"
              onClick={() => console.log("Viewing simple list item:", news.title)}
            >
              <p className="font-normal text-gray-800">{news.title}</p>
              <span
                className={`px-3 py-1 text-sm font-medium rounded ${statusColors[news.status] || "bg-gray-500 text-white"}`}
              >
                {news.status}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center mt-6 gap-4">
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-2 rounded shadow-md font-medium text-base flex items-center gap-2"
          style={{ backgroundColor: Colors.primary, color: "#fff" }}
        >
          <PlusIcon className="w-5 h-5" /> Add News
        </button>
      </div>

      {/* News Modal */}
      <NewsFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddNews}
      />
    </div>
  );
};

export default NewsManagement;
