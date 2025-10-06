import React, { useState } from "react";
import NewsFormModal from "./NewsFormModal";
import { PlusIcon } from "@heroicons/react/24/outline";
import {
  Colors,
  statsCardsData,
  statusColors,
  newsListData,
} from "../../../utils/Data";
import StatCard from "../../../components/common/cards/StatCard";

const NewsManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newsList, setNewsList] = useState(newsListData);

  const handleAddNews = (newsData) => {
    const newSimpleNews = {
      title: newsData.title,
      category: newsData.category,
      status: "Draft",
      author: "New User",
      date: new Date().toISOString().slice(0, 10),
    };
    setNewsList([newSimpleNews, ...newsList]);
    setIsModalOpen(false);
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
      <header className="mb-6 sm:mb-8 border-b border-gray-200 pb-3 sm:pb-4 text-center sm:text-left">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold leading-tight tracking-tight text-gray-900 break-words">
          Content Hub: News Articles
        </h1>
        <p className="text-sm sm:text-base text-gray-500 mt-1">
          Manage, review, and publish news content across all categories.
        </p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 mb-10">
        {statsCardsData.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-3 sm:gap-4">
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 text-center sm:text-left">
          News Articles ({newsList.length})
        </h2>

        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg shadow-md font-semibold text-sm sm:text-base flex justify-center items-center gap-2 transition duration-150 ease-in-out hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-opacity-50 whitespace-nowrap"
          style={{
            backgroundColor: primaryColor,
            color: "#fff",
            borderColor: primaryColor,
            "--tw-ring-color": primaryColor,
          }}
        >
          <PlusIcon className="w-5 h-5" />
          Create New Article
        </button>
      </div>

      {/* Featured Topic */}
      <div className="bg-white p-4 sm:p-5 rounded-xl shadow-md border border-gray-100 mb-8 w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-3 w-full">
          <h3 className="text-sm sm:text-base md:text-lg font-medium text-gray-700 text-center sm:text-left break-words">
            Featured Topic: Kenya's Economic Outlook
          </h3>
          <span
            className={`inline-flex items-center rounded-lg px-3 py-1 text-xs sm:text-sm font-semibold ring-1 ring-inset ${getCategoryColorClasses(
              "Economy"
            )}`}
          >
            Economy
          </span>
        </div>
      </div>

      {/* News List */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden w-full">
        {/* Desktop Header */}
        <div className="hidden md:flex justify-between items-center px-6 py-3 border-b border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
          <div className="flex-1 min-w-0">Article Title</div>
          <div className="w-28 text-center">Status</div>
          <div className="w-28 text-center">Category</div>
          <div className="w-28 text-center">Date</div>
        </div>

        {newsList.length === 0 ? (
          <div className="p-8 sm:p-10 text-center text-gray-500 text-base sm:text-lg">
            <p className="mb-2">No news articles found.</p>
            <p>
              Use the <strong>Create New Article</strong> button to start
              writing!
            </p>
          </div>
        ) : (
          <ul className="max-h-[420px] overflow-y-auto divide-y divide-gray-100 custom-scrollbar">
            {newsList.map((news, idx) => (
              <li
                key={idx}
                className="flex flex-col md:flex-row justify-between md:items-center gap-3 px-4 sm:px-6 py-3 sm:py-4 transition duration-150 hover:bg-gray-50 cursor-pointer"
              >
                {/* Title + Author */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-base sm:text-lg text-gray-900 truncate break-words">
                    {news.title}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                    Author: {news.author}
                  </p>
                </div>

                {/* Meta Info */}
                <div className="flex flex-wrap md:flex-nowrap items-center justify-between md:justify-end gap-2 sm:gap-3 w-full md:w-auto">
                  <span
                    className={`flex-1 md:w-28 text-center px-3 py-1 text-xs sm:text-sm font-medium rounded-full whitespace-nowrap ${getStatusColorClasses(
                      news.status
                    )}`}
                  >
                    {news.status}
                  </span>
                  <span
                    className={`flex-1 md:w-28 text-center px-3 py-1 text-xs sm:text-sm font-medium rounded-full whitespace-nowrap ring-1 ring-inset ${getCategoryColorClasses(
                      news.category
                    )}`}
                  >
                    {news.category}
                  </span>
                  <div className="flex-1 md:w-28 text-center">
                    <p className="text-xs sm:text-sm text-gray-700 font-medium truncate">
                      {news.date}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Modal */}
      <NewsFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddNews}
      />
    </div>
  );
};

export default NewsManagement;
