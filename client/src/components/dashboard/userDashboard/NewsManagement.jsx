import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchNewsByUser, createNews } from "../../../redux/slices/newsSlice";
import NewsFormModal from "../../modal/NewsFormModal";
import NewsDetailsModal from "../../modal/NewsDetailsModal";
import { PlusIcon } from "@heroicons/react/24/outline";
import { Colors } from "../../../utils/Data";
import StatCard from "../../cards/dashboard/StatCard";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

const NewsManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.user);
  const news = useSelector((state) => state.news.list || []);
  const loading = useSelector((state) => state.news.loading);
  const error = useSelector((state) => state.news.error);

  const [currentPage, setCurrentPage] = useState(1);
  const newsPerPage = 8;

  useEffect(() => {
    if (user && user._id) {
      dispatch(fetchNewsByUser(user._id));
    }
  }, [dispatch, user]);

  const totalNews = news.length;
  const totalPromotions = news.filter(
    (item) => item.status === "approved"
  ).length;
  const totalPaid = news.filter((item) => item.paymentStatus === "Paid").length;

  const handleAddNews = async (formData) => {
    if (!user?._id) return alert("User not found!");
    dispatch(createNews({ newsData: formData, userId: user._id }))
      .unwrap()
      .then(() => {
        alert("✅ Article submitted successfully!");
        setIsModalOpen(false);
      })
      .catch((err) => {
        alert(err.message || "Something went wrong!");
      });
  };

  const handlePayNow = async (newsId) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/payment/create-checkout-session`,
        {
          newsId,
          amount: 10,
        },
        { withCredentials: true }
      );
      window.location.href = response.data.url;
    } catch (err) {
      console.error("Payment error:", err.response?.data || err.message);
      alert("Error initiating payment. Make sure you are logged in.");
    }
  };

  const handleNewsClick = (newsItem) => {
    setSelectedNews(newsItem);
    setIsDetailsOpen(true);
  };

  const primaryColor = Colors.primary || "#10B981";

  const getStatusColorClasses = (status) => {
    const base =
      "px-3 py-1 rounded-full text-xs sm:text-sm font-medium ring-1 ring-inset";
    switch (status) {
      case "approved":
        return `${base} bg-green-100 text-green-700 ring-green-200`;
      case "pending":
        return `${base} bg-yellow-100 text-yellow-700 ring-yellow-200`;
      case "rejected":
        return `${base} bg-red-100 text-red-700 ring-red-200`;
      default:
        return `${base} bg-gray-100 text-gray-700 ring-gray-200`;
    }
  };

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

  const indexOfLastNews = currentPage * newsPerPage;
  const indexOfFirstNews = indexOfLastNews - newsPerPage;
  const currentNews = news?.slice(indexOfFirstNews, indexOfLastNews) || [];
  const totalPages = Math.ceil((news?.length || 0) / newsPerPage);

  return (
    <div className="p-3 sm:p-6 lg:p-8 w-full max-w-7xl mx-auto bg-gray-50 font-sans overflow-hidden min-h-[80vh] sm:min-h-[90vh]">
      {/* Header */}
      <header className="mb-6 border-b border-gray-200 pb-3 text-center sm:text-left">
        <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900">
          Content Hub: News Articles
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage, review, and publish your news content.
        </p>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-8 gap-4">
        <StatCard
          title="Your Submitted News"
          value={totalNews}
          change={`+${totalNews} Total`}
          icon="news"
        />
        <StatCard
          title="Approved Promotions"
          value={totalPromotions}
          change={`+${totalPromotions} Approved`}
          icon="promotion"
        />
        <StatCard
          title="Total Payments"
          value={`$${totalPaid * 10}`}
          change={`${totalPaid} Paid`}
          icon="activity"
        />
      </div>

      {/* Add Button */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 text-center sm:text-left">
          Your News Articles ({news?.length || 0})
        </h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 w-full sm:w-auto"
          style={{ backgroundColor: primaryColor, color: "#fff" }}
        >
          <PlusIcon className="w-5 h-5" />
          Create New Article
        </button>
      </div>

      {/* Table (Responsive Card View on Mobile) */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden w-full">
        {loading ? (
          <div className="p-10 text-center text-gray-500">Loading...</div>
        ) : error ? (
          <div className="p-10 text-center text-red-500">
            {error?.message || "Something went wrong!"}
          </div>
        ) : currentNews.length === 0 ? (
          <div className="p-10 text-center text-gray-500">
            No news articles found.
          </div>
        ) : (
          <>
            {/* Desktop Table View (md:block) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-sm sm:text-base">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase text-xs sm:text-sm">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase text-xs sm:text-sm">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase text-xs sm:text-sm">
                      Category
                    </th>
                    <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase text-xs sm:text-sm">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase text-xs sm:text-sm">
                      Payment
                    </th>
                    <th className="px-6 py-3 text-center font-medium text-gray-500 uppercase text-xs sm:text-sm">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {currentNews.map((item) => (
                    <tr key={item._id} className="hover:bg-gray-50">
                      <td className="px-6 py-3 whitespace-normal text-sm font-semibold text-gray-900 break-words">
                        {item.title}
                      </td>
                      <td className="px-6 py-3 whitespace-nowrap">
                        <span className={getStatusColorClasses(item.status)}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-3 whitespace-nowrap">
                        <span
                          className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ring-1 ring-inset ${getCategoryColorClasses(
                            item.category
                          )}`}
                        >
                          {item.category}
                        </span>
                      </td>
                      <td className="px-6 py-3 whitespace-nowrap text-gray-500">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-3 whitespace-nowrap font-medium">
                        <span
                          className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
                            item.paymentStatus === "Paid"
                              ? "bg-green-100 text-green-700 ring-green-200"
                              : "bg-gray-100 text-gray-700 ring-gray-200"
                          }`}
                        >
                          {item.paymentStatus}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-center">
                        <div className="flex justify-center items-center gap-2">
                          <button
                            onClick={() => handleNewsClick(item)}
                            className="px-3 py-1 text-sm rounded-lg text-white font-medium hover:opacity-90"
                            style={{ backgroundColor: primaryColor }}
                          >
                            View
                          </button>

                          {item.status === "approved" &&
                            item.paymentStatus !== "Paid" && (
                              <button
                                onClick={() => handlePayNow(item._id)}
                                className="px-3 py-1 text-sm rounded-lg bg-green-100 text-green-700 hover:bg-green-200"
                              >
                                Pay Now
                              </button>
                            )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View (block sm:hidden) */}
            <div className="md:hidden space-y-4 p-4 divide-y divide-gray-100">
              {currentNews.map((item) => (
                <div
                  key={item._id}
                  className="pt-4 first:pt-0 bg-white shadow-sm rounded-lg border border-gray-100 p-4"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-base font-bold text-gray-900 line-clamp-2 pr-2">
                      {item.title}
                    </h3>
                    <span className={getStatusColorClasses(item.status)}>
                      {item.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-y-2 text-sm">
                    <p className="text-gray-500 font-medium">Category:</p>
                    <div className="text-right">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset ${getCategoryColorClasses(
                          item.category
                        )}`}
                      >
                        {item.category}
                      </span>
                    </div>

                    <p className="text-gray-500 font-medium">Date:</p>
                    <p className="text-gray-700 text-right">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </p>

                    <p className="text-gray-500 font-medium">Payment:</p>
                    <div className="text-right">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          item.paymentStatus === "Paid"
                            ? "bg-green-100 text-green-700 ring-green-200"
                            : "bg-gray-100 text-gray-700 ring-gray-200"
                        }`}
                      >
                        {item.paymentStatus}
                      </span>
                    </div>
                  </div>

                  {/* Actions for Mobile */}
                  <div className="flex justify-end items-center gap-2 mt-3 pt-3 border-t border-gray-100">
                    <button
                      onClick={() => handleNewsClick(item)}
                      className="px-3 py-1 text-xs rounded-lg text-white font-medium hover:opacity-90 flex-1"
                      style={{ backgroundColor: primaryColor }}
                    >
                      View Details
                    </button>

                    {item.status === "approved" &&
                      item.paymentStatus !== "Paid" && (
                        <button
                          onClick={() => handlePayNow(item._id)}
                          className="px-3 py-1 text-xs rounded-lg bg-green-100 text-green-700 hover:bg-green-200 flex-1"
                        >
                          Pay Now ($10)
                        </button>
                      )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Pagination */}
      {news?.length > newsPerPage && (
        <div className="flex justify-center items-center mt-4 gap-3 flex-wrap text-sm sm:text-base">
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
