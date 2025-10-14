import React, { useState } from "react";
import NewsFormModal from "../../modal/NewsFormModal";
import NewsDetailsModal from "../../modal/NewsDetailsModal";
import { PlusIcon } from "@heroicons/react/24/outline";
import {
  Colors,
  statsCardsData,
  statusColors,
  newsListData,
} from "../../../utils/Data";
import StatCard from "../../cards/dashboard/StatCard";

const NewsManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newsList, setNewsList] = useState(newsListData);
  const [selectedNews, setSelectedNews] = useState(null); // 👈
  const [isDetailsOpen, setIsDetailsOpen] = useState(false); // 👈

  const handleAddNews = (newsData) => {
    const newSimpleNews = {
      title: newsData.title,
      category: newsData.category,
      status: "Draft",
      author: "New User",
      date: new Date().toISOString().slice(0, 10),
      description: newsData.description || "No description provided.",
    };
    setNewsList([newSimpleNews, ...newsList]);
    setIsModalOpen(false);
  };

  const handleNewsClick = (news) => {
    setSelectedNews(news);
    setIsDetailsOpen(true);
  };

  const primaryColor = Colors.primary || "#10B981";

  const getStatusColorClasses = (status) =>
    statusColors[status] ||
    "bg-indigo-100 text-indigo-800 ring-1 ring-inset ring-indigo-200";

  const getCategoryColorClasses = (category) => {
    switch (category) {
      case "Economy":
        return "bg-blue-50 text-blue-700 ring-blue-500/50";
      case "Tourism":
        return "bg-teal-50 text-teal-700 ring-teal-500/50";
      case "Policy":
        return "bg-purple-50 text-purple-700 ring-purple-500/50";
      default:
        return "bg-gray-50 text-gray-700 ring-gray-500/50";
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 w-full max-w-7xl mx-auto min-h-screen bg-gray-50 font-sans overflow-x-hidden">
      {/* Header */}
      <header className="mb-6 border-b border-gray-200 pb-3 text-center sm:text-left">
        <h1 className="text-2xl font-extrabold text-gray-900">
          Content Hub: News Articles
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage, review, and publish news content.
        </p>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {statsCardsData.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Add Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          News Articles ({newsList.length})
        </h2>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2 rounded-lg font-semibold flex items-center gap-2"
          style={{ backgroundColor: primaryColor, color: "#fff" }}
        >
          <PlusIcon className="w-5 h-5" />
          Create New Article
        </button>
      </div>

      {/* News List */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden w-full">
        {newsList.length === 0 ? (
          <div className="p-10 text-center text-gray-500">
            No news articles found.
          </div>
        ) : (
          <ul className="max-h-[420px] overflow-y-auto divide-y divide-gray-100">
            {newsList.map((news, idx) => (
              <li
                key={idx}
                className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 px-6 py-4 hover:bg-gray-50 cursor-pointer transition"
                onClick={() => handleNewsClick(news)}
              >
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-lg text-gray-900 truncate">
                    {news.title}
                  </p>
                  <p className="text-sm text-gray-500 truncate">
                    Author: {news.author}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {/* Fixed size badges */}
                  <span
                    className={`w-25 text-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColorClasses(
                      news.status
                    )} truncate`}
                  >
                    {news.status}
                  </span>
                  <span
                    className={`w-30 text-center px-3 py-1 rounded-full text-sm font-medium ring-1 ring-inset ${getCategoryColorClasses(
                      news.category
                    )} truncate`}
                  >
                    {news.category}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Modals */}
      <NewsFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddNews}
      />

      {/* 👇 News Details Modal */}
      <NewsDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        news={selectedNews}
      />
    </div>
  );
};

export default NewsManagement;
