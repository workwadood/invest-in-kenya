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
  const [selectedNews, setSelectedNews] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const newsPerPage = 8;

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

  // Pagination logic
  const indexOfLastNews = currentPage * newsPerPage;
  const indexOfFirstNews = indexOfLastNews - newsPerPage;
  const currentNews = newsList.slice(indexOfFirstNews, indexOfLastNews);
  const totalPages = Math.ceil(newsList.length / newsPerPage);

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
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-10">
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

      {/* News Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden w-full">
        {newsList.length === 0 ? (
          <div className="p-10 text-center text-gray-500">
            No news articles found.
          </div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">
                  Author
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {currentNews.map((news, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleNewsClick(news)}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    {news.title}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {news.author}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColorClasses(
                        news.status
                      )}`}
                    >
                      {news.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ring-1 ring-inset ${getCategoryColorClasses(
                        news.category
                      )}`}
                    >
                      {news.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {news.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination Controls */}
      {newsList.length > newsPerPage && (
        <div className="flex justify-center items-center mt-4 gap-3">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {/* Modals */}
      <NewsFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddNews}
      />

      <NewsDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        news={selectedNews}
      />
    </div>
  );
};

export default NewsManagement;
