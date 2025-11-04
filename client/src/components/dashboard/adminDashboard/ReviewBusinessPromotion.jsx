import React, { useEffect, useState } from "react";
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import Modal from "../../modal/NewsModal";
import ReviewBusinessModalContent from "../../modal/ReviewBusinessModalContent";
import { getStatusClasses, Colors } from "../../../utils/Data";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllPromotions,
  updatePromotionStatus,
} from "../../../redux/slices/promotionsSlice";

const ReviewBusinessPromotion = () => {
  const dispatch = useDispatch();
  const { adminPromotions, loading, error } = useSelector(
    (state) => state.promotions
  );

  const [selectedPromo, setSelectedPromo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ✅ Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  // ✅ Fetch promotions when component mounts
  useEffect(() => {
    dispatch(fetchAllPromotions());
  }, [dispatch]);

  const handleReviewClick = (promo) => {
    setSelectedPromo(promo);
    setIsModalOpen(true);
  };

  const handleAction = async (id, action) => {
    await dispatch(updatePromotionStatus({ id, action }));
    setIsModalOpen(false);
  };

  // ✅ Pagination logic
  const totalItems = adminPromotions?.length || 0;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = adminPromotions?.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10 transition-all duration-300 ease-in-out">
      {/* Header */}
      <h1 className="text-xl md:text-2xl font-extrabold text-gray-800 mb-6 flex items-center gap-2 md:gap-3">
        <HiOutlineRocketLaunch size={28} style={{ color: Colors.primary }} />
        Business Promotions Review
      </h1>

      {/* Main Card */}
      <div className="bg-white shadow-xl rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-4 md:p-6">
          <h2 className="text-lg md:text-xl font-semibold text-gray-700 mb-4">
            Pending Promotions
          </h2>
        </div>

        {/* Loading / Error / Empty States */}
        {loading && (
          <div className="text-center py-16 text-gray-400 text-sm">
            Loading promotions...
          </div>
        )}

        {error && (
          <div className="text-center py-16 text-red-500 text-sm">{error}</div>
        )}

        {!loading && totalItems === 0 && (
          <div className="text-center py-16 text-gray-400 text-sm">
            No promotions to review 🚀
          </div>
        )}

        {!loading && totalItems > 0 && (
          <>
            {/* Desktop Table */}
            <div className="overflow-x-auto hidden md:block">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider w-1/5">
                      Title
                    </th>
                    <th className="px-8 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider w-1/5">
                      Author
                    </th>
                    <th className="px-14 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider w-1/5">
                      Date
                    </th>
                    <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider w-1/5">
                      Status
                    </th>
                    <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider text-center w-1/5">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {currentItems.map((item, index) => (
                    <tr
                      key={item._id}
                      className={`transition duration-200 ease-in-out hover:bg-gray-50 ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                      }`}
                    >
                      <td className="px-6 py-3 font-medium text-gray-800">
                        {item.title}
                      </td>
                      <td className="px-8 py-3 text-gray-600">
                        {item.author?.name || "N/A"}
                      </td>
                      <td className="px-8 py-3 text-gray-600">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-3 text-gray-600 capitalize">
                        {item.status}
                      </td>
                      <td className="px-6 py-3 text-center">
                        {item.status?.toLowerCase() === "pending" ? (
                          <button
                            onClick={() => handleReviewClick(item)}
                            className="inline-flex items-center justify-center px-4 py-2 w-28 text-white text-sm font-medium rounded-lg shadow-md hover:opacity-90 active:scale-95 transition-all duration-200"
                            style={{ backgroundColor: Colors.primary }}
                          >
                            Review
                          </button>
                        ) : item.status?.toLowerCase() === "rejected" ? (
                          <button
                            disabled
                            className="inline-flex items-center justify-center px-4 py-2 w-28 text-white text-sm font-medium rounded-lg shadow-md transition-all duration-200"
                            style={{ backgroundColor: "#e63946" }}
                          >
                            Rejected
                          </button>
                        ) : (
                          <button
                            disabled
                            className="inline-flex items-center justify-center px-4 py-2 w-28 text-white text-sm font-medium rounded-lg shadow-md transition-all duration-200"
                            style={{ backgroundColor: "#b0b0b0" }}
                          >
                            Approved
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="block md:hidden space-y-4 p-3">
              {currentItems.map((item) => (
                <div
                  key={item._id}
                  className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col gap-2 hover:shadow-md transition-all duration-200"
                >
                  <h3 className="text-sm font-bold text-gray-800">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500">
                    Author:{" "}
                    <span className="font-medium">
                      {item.author?.name || "N/A"}
                    </span>
                  </p>
                  <p className="text-xs text-gray-500">
                    Date:{" "}
                    <span className="font-medium">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </p>

                  <div className="flex justify-between items-center mt-2">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-semibold uppercase border ${getStatusClasses(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                    {item.status?.toLowerCase() === "pending" ? (
                      <button
                        onClick={() => handleReviewClick(item)}
                        className="px-3 py-1.5 text-xs text-white rounded-md font-semibold hover:opacity-90 active:scale-95 transition-all duration-200"
                        style={{ backgroundColor: Colors.primary }}
                      >
                        Review
                      </button>
                    ) : (
                      <span className="text-gray-400 italic text-xs">
                        {item.status}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* ✅ Pagination Controls */}
            <div className="flex justify-between items-center px-6 py-4 border-t border-gray-100 text-sm text-gray-600">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className={`px-3 py-1 rounded-md border ${
                  currentPage === 1
                    ? "text-gray-400 border-gray-200"
                    : "text-gray-700 hover:bg-gray-100 border-gray-300"
                }`}
              >
                Previous
              </button>
              <span>
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className={`px-3 py-1 rounded-md border ${
                  currentPage === totalPages
                    ? "text-gray-400 border-gray-200"
                    : "text-gray-700 hover:bg-gray-100 border-gray-300"
                }`}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>

      {/* Review Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Review Business Promotion"
      >
        {selectedPromo && (
          <ReviewBusinessModalContent
            promo={selectedPromo}
            onApprove={() => handleAction(selectedPromo._id, "Approved")}
            onReject={() => handleAction(selectedPromo._id, "Rejected")}
          />
        )}
      </Modal>
    </div>
  );
};

export default ReviewBusinessPromotion;
