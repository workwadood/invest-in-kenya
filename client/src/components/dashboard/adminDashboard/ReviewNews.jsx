import React, { useState } from "react";
import { HiOutlineDocumentText } from "react-icons/hi";
import { newsListData, Colors, getStatusClasses } from "../../../utils/Data";
import Modal from "../../modal/NewsModal";
import ReviewNewsModalContent from "../../modal/ReviewNewsModalContent";

const ReviewNews = () => {
  const [newsList, setNewsList] = useState(newsListData);
  const [selectedNews, setSelectedNews] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleReviewClick = (news) => {
    setSelectedNews(news);
    setIsModalOpen(true);
  };

  const handleAction = (id, action) => {
    setLoading(true);
    setTimeout(() => {
      setNewsList((prev) =>
        prev.map((news) =>
          news.id === id ? { ...news, status: action } : news
        )
      );
      setIsModalOpen(false);
      setLoading(false);
    }, 600); 
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10 transition-all duration-300">
      {/* Header */}
      <header className="mb-6 flex items-center gap-3">
        <HiOutlineDocumentText
          size={30}
          className="text-primary"
          style={{ color: Colors.primary }}
        />
        <h1 className="text-2xl font-extrabold text-gray-800">
          News Review Center
        </h1>
      </header>

      {/* Card Container */}
      <section className="bg-white shadow-xl rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg md:text-xl font-semibold text-gray-700">
            Pending Articles
          </h2>
          <span className="text-sm text-gray-500">
            Total {newsList.length} articles
          </span>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        )}

        {!loading && (
          <div className="overflow-x-auto">
            {/* Desktop Table */}
            <div className="hidden md:block">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider w-2/5">
                      Article Title
                    </th>
                    <th className="px-12 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider">
                      Author
                    </th>
                    <th className="px-0 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider">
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

              <div className="max-h-96 overflow-y-auto">
                <table className="w-full text-left border-collapse">
                  <tbody className="divide-y divide-gray-100">
                    {newsList.map((news, index) => (
                      <tr
                        key={news.id}
                        className={`transition duration-150 ease-in-out ${
                          index % 2 === 0 ? "bg-white" : "bg-gray-50"
                        } hover:bg-gray-100/60`}
                      >
                        <td className="px-6 py-3 font-medium text-gray-700 truncate">
                          {news.title}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {news.author}
                        </td>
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
                              className="inline-flex items-center justify-center px-4 py-2 text-white text-sm font-medium rounded-lg shadow-md hover:opacity-90 transition duration-200 transform hover:scale-[1.03] active:scale-95"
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

            {/* Mobile Version */}
            <div className="block md:hidden space-y-4 p-3">
              {newsList.map((news) => (
                <article
                  key={news.id}
                  className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all"
                >
                  <h3 className="text-sm font-bold text-gray-800">
                    {news.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Author: <span className="font-medium">{news.author}</span>
                  </p>
                  <p className="text-xs text-gray-500">
                    Date: <span className="font-medium">{news.date}</span>
                  </p>

                  <div className="flex justify-between items-center mt-3">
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
                        className="px-3 py-1.5 text-xs text-white rounded-md font-semibold hover:opacity-90 transition active:scale-95"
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
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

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
