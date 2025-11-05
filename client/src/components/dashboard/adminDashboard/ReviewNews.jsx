import React, { useState, useEffect } from "react";
import { HiOutlineDocumentText } from "react-icons/hi";
import { Colors, getStatusClasses } from "../../../utils/Data";
import Modal from "../../modal/NewsModal";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllNews } from "../../../redux/slices/newsSlice";
import ReviewNewsModalContent from "../../modal/ReviewNewsModalContent";
const API_URL = import.meta.env.VITE_API_URL;

const ReviewNews = () => {
  const [selectedNews, setSelectedNews] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 7;
  const dispatch = useDispatch();
  const { allNews = [], loading } = useSelector((state) => state.news);

  useEffect(() => {
    dispatch(fetchAllNews());
  }, [dispatch]);

  const handleReviewClick = (news) => {
    setSelectedNews(news);
    setIsModalOpen(true);
  };

  const handleAction = async (id, action) => {
    try {
      let url = "";
      if (action === "Approved") {
        url = `${API_URL}/api/news/publish/${id}`;
      } else if (action === "Rejected") {
        url = `${API_URL}/api/news/reject/${id}`;
      }

      const res = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body:
          action === "Rejected"
            ? JSON.stringify({ rejectionReason: "Rejected via admin panel" })
            : null,
      });

      if (!res.ok) throw new Error("Failed to update news status");

      await res.json();
      setIsModalOpen(false);
      dispatch(fetchAllNews());
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // === Pagination Logic ===
  const totalPages = Math.ceil(allNews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = allNews.slice(startIndex, startIndex + itemsPerPage);

  // === JSX ===
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10 transition-all duration-300">
      {/* Header */}
      <header className="mb-6 flex items-center gap-3">
        <HiOutlineDocumentText
          size={34}
          className="text-primary"
          style={{ color: Colors.primary }}
        />
        <h1 className="text-3xl font-extrabold text-gray-800">
          News Review Center
        </h1>
      </header>

      {/* Table/List Container */}
      <section className="bg-white shadow-2xl rounded-3xl border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg md:text-xl font-semibold text-gray-700">
            All Submitted Articles
          </h2>
          <span className="text-sm text-gray-500">
            Total {allNews.length} Articles
          </span>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-10">
            <div
              className="animate-spin rounded-full h-8 w-8 border-b-2"
              style={{ borderColor: Colors.primary }}
            ></div>
          </div>
        ) : currentItems.length === 0 ? (
          <div className="text-center py-6 text-gray-500 italic">
            No articles found
          </div>
        ) : (
          <>
            {/* DESKTOP TABLE VIEW (md:block) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="min-w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 uppercase text-xs tracking-wider">
                    <th className="px-6 py-3 font-semibold">Article Title</th>
                    <th className="px-6 py-3 font-semibold">Author</th>
                    <th className="px-6 py-3 font-semibold">Date Submitted</th>
                    <th className="px-6 py-3 font-semibold text-center">
                      Status
                    </th>
                    <th className="px-6 py-3 font-semibold text-center">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {currentItems.map((news, index) => (
                    <tr
                      key={news._id}
                      className={`transition duration-150 ease-in-out ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                      } hover:bg-gray-100`}
                    >
                      <td className="px-6 py-3 font-medium text-gray-800 max-w-xs truncate">
                        {news.title}
                      </td>
                      <td className="px-6 py-3 text-gray-600">
                        {news.author?.name || "N/A"}
                      </td>
                      <td className="px-6 py-3 text-gray-500">
                        {new Date(news.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-3 text-center">
                        <span className={getStatusClasses(news.status)}>
                          {news.status.charAt(0).toUpperCase() +
                            news.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-center">
                        {news.status.toLowerCase() === "pending" ? (
                          <button
                            onClick={() => handleReviewClick(news)}
                            className="px-5 py-2 rounded-lg text-white text-sm font-semibold shadow-md transition transform hover:scale-[1.03] active:scale-95"
                            style={{ backgroundColor: Colors.primary }}
                          >
                            Review
                          </button>
                        ) : news.status.toLowerCase() === "approved" ? (
                          <button
                            disabled
                            className="px-5 py-2 rounded-lg text-gray-700 text-sm font-semibold shadow-md cursor-not-allowed"
                            style={{ backgroundColor: "#E5E7EB" }} // Light gray
                          >
                            Approved
                          </button>
                        ) : news.status.toLowerCase() === "rejected" ? (
                          <button
                            disabled
                            className="px-5 py-2 rounded-lg text-white text-sm font-semibold shadow-md cursor-not-allowed"
                            style={{ backgroundColor: "#EF4444" }} // Red
                          >
                            Rejected
                          </button>
                        ) : news.status.toLowerCase() === "published" ? (
                          <button
                            disabled
                            className="px-5 py-2 rounded-lg text-gray-800 text-sm font-semibold shadow-md cursor-not-allowed"
                            style={{ backgroundColor: "#D1FAE5" }} // Light green
                          >
                            Published
                          </button>
                        ) : (
                          <span className="text-gray-400 italic">
                            {news.status}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* MOBILE CARD VIEW (md:hidden) */}
            <div className="md:hidden p-4 space-y-4">
              {currentItems.map((news) => (
                <div
                  key={news._id}
                  className="bg-white p-4 border border-gray-200 rounded-lg shadow-sm"
                >
                  {/* Title & Author */}
                  <h3 className="text-base font-bold text-gray-800 mb-1">
                    {news.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">
                    By: {news.author?.name || "N/A"}
                  </p>

                  {/* Date (Full width row) */}
                  <div className="flex justify-between text-sm mb-3 pb-3 border-b border-gray-100">
                    <p className="text-gray-600 font-medium">Date Submitted:</p>
                    <p className="text-gray-500 text-right">
                      {new Date(news.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  {/* Status & Actions (Stacked for clarity) */}
                  <div className="flex flex-col gap-3">
                    {/* Status */}
                    <div className="flex flex-col items-start gap-1">
                      <p className="text-sm font-medium text-gray-600">
                        Current Status:
                      </p>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase border ${getStatusClasses(
                          news.status
                        )}`}
                      >
                        {news.status}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="pt-3">
                      {news.status.toLowerCase() === "pending" ? (
                        <button
                          onClick={() => handleReviewClick(news)}
                          className="w-full px-4 py-2 rounded-lg text-white text-sm font-semibold shadow-md transition transform hover:scale-[1.03] active:scale-95"
                          style={{ backgroundColor: Colors.primary }}
                        >
                          Review Article
                        </button>
                      ) : news.status.toLowerCase() === "approved" ? (
                        <button
                          disabled
                          className="w-full px-4 py-2 rounded-lg text-gray-700 text-sm font-semibold shadow-md cursor-not-allowed"
                          style={{ backgroundColor: "#E5E7EB" }}
                        >
                          Approved
                        </button>
                      ) : news.status.toLowerCase() === "rejected" ? (
                        <button
                          disabled
                          className="w-full px-4 py-2 rounded-lg text-white text-sm font-semibold shadow-md cursor-not-allowed"
                          style={{ backgroundColor: "#EF4444" }}
                        >
                          Rejected
                        </button>
                      ) : news.status.toLowerCase() === "published" ? (
                        <button
                          disabled
                          className="w-full px-4 py-2 rounded-lg text-gray-800 text-sm font-semibold shadow-md cursor-not-allowed"
                          style={{ backgroundColor: "#D1FAE5" }}
                        >
                          Published
                        </button>
                      ) : (
                        <p className="text-center text-gray-400 italic text-sm">
                          {news.status}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 py-5 border-t border-gray-100">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
                currentPage === 1
                  ? "text-gray-400 border-gray-200"
                  : "text-gray-700 border-gray-300 hover:bg-gray-100"
              }`}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded-md text-sm font-medium ${
                  currentPage === i + 1
                    ? "text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                style={
                  currentPage === i + 1
                    ? { backgroundColor: Colors.primary }
                    : {}
                }
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
                currentPage === totalPages
                  ? "text-gray-400 border-gray-200"
                  : "text-gray-700 border-gray-300 hover:bg-gray-100"
              }`}
            >
              Next
            </button>
          </div>
        )}
      </section>

      {/* Review Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Review Article"
      >
        {selectedNews && (
          <ReviewNewsModalContent
            news={selectedNews}
            onApprove={() => handleAction(selectedNews._id, "Approved")}
            onReject={() => handleAction(selectedNews._id, "Rejected")}
          />
        )}
      </Modal>
    </div>
  );
};

export default ReviewNews;
