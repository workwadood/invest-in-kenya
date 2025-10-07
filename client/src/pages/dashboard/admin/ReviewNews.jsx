import React, { useState } from "react";
import { HiOutlineDocumentText } from "react-icons/hi";
import { newsListData, Colors } from "../../../utils/Data";
import Modal from "../user/NewsModal";
import ReviewNewsModalContent from "./ReviewNewsModalContent";

const ReviewNews = () => {
  const [newsList, setNewsList] = useState(newsListData);
  const [selectedNews, setSelectedNews] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleReviewClick = (news) => {
    setSelectedNews(news);
    setIsModalOpen(true);
  };

  const handleAction = (id, action) => {
    setNewsList((prev) =>
      prev.map((news) => (news.id === id ? { ...news, status: action } : news))
    );
    setIsModalOpen(false);
  };

  const getStatusClasses = (status) => {
    switch (status) {
      case "Pending":
        return "bg-amber-100 text-amber-700 border-amber-300";
      case "Approved":
        return "bg-green-100 text-green-700 border-green-300";
      case "Rejected":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10">
      <h1 className="text-xl md:text-2xl font-extrabold text-gray-800 mb-6 flex items-center gap-2 md:gap-3">
        <HiOutlineDocumentText size={28} style={{ color: Colors.primary }} />
        News Review Center
      </h1>

      <div className="bg-white shadow-xl rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-4 md:p-6">
          <h2 className="text-lg md:text-xl font-semibold text-gray-700 mb-4">
            Pending Articles
          </h2>
        </div>

        {/* Table Section */}
        <div className="overflow-x-auto">
          {/* Desktop Table */}
          <div className="hidden md:block">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider w-2/5">
                    Article Title
                  </th>
                  <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider">
                    Author
                  </th>
                  <th className="px-8 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider">
                    Date Submitted
                  </th>
                  <th className="px-2 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider text-left">
                    Status
                  </th>
                  <th className="px-8 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider text-right">
                    Actions
                  </th>
                </tr>
              </thead>
            </table>

            {/* Scrollable Table Body */}
            <div className="max-h-96 overflow-y-auto">
              <table className="w-full text-left border-collapse">
                <tbody className="divide-y divide-gray-100">
                  {newsList.map((news, index) => (
                    <tr
                      key={news.id}
                      className={`transition duration-150 ease-in-out ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                      }`}
                    >
                      <td className="px-6 py-3 font-medium text-gray-700">
                        {news.title}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{news.author}</td>
                      <td className="px-6 py-4 text-gray-500 text-sm">
                        {news.date}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase border ${getStatusClasses(
                            news.status
                          )}`}
                        >
                          {news.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {news.status === "Pending" ? (
                          <button
                            onClick={() => handleReviewClick(news)}
                            className="inline-flex items-center justify-center px-4 py-2 text-white text-sm font-medium rounded-lg shadow-md hover:opacity-90 transition duration-200 transform hover:scale-[1.03]"
                            style={{ backgroundColor: Colors.primary }}
                          >
                            Review
                          </button>
                        ) : (
                          <span className="inline-flex items-center text-gray-400 italic text-sm">
                            {news.status}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="block md:hidden space-y-4 p-3">
            {newsList.map((news) => (
              <div
                key={news.id}
                className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col gap-2"
              >
                <h3 className="text-sm font-bold text-gray-800">
                  {news.title}
                </h3>
                <p className="text-xs text-gray-500">
                  Author: <span className="font-medium">{news.author}</span>
                </p>
                <p className="text-xs text-gray-500">
                  Date: <span className="font-medium">{news.date}</span>
                </p>
                <div className="flex justify-between items-center mt-2">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-semibold uppercase border ${getStatusClasses(
                      news.status
                    )}`}
                  >
                    {news.status}
                  </span>
                  {news.status === "Pending" ? (
                    <button
                      onClick={() => handleReviewClick(news)}
                      className="px-3 py-1.5 text-xs text-white rounded-md font-semibold hover:opacity-90 transition"
                      style={{ backgroundColor: Colors.primary }}
                    >
                      Review
                    </button>
                  ) : (
                    <span className="text-gray-400 italic text-xs">
                      {news.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 md:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-500 flex justify-between items-center">
          <span>Total {newsList.length} articles.</span>
        </div>
      </div>

      {/* Modal for Review */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Review Article"
      >
        {selectedNews && (
          <ReviewNewsModalContent
            news={selectedNews}
            onApprove={() => handleAction(selectedNews.id, "Approved")}
            onReject={() => handleAction(selectedNews.id, "Rejected")}
          />
        )}
      </Modal>
    </div>
  );
};

export default ReviewNews;
