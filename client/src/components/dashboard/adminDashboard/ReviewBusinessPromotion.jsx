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
    (state) => state.promotions // ✅ fixed selector
  );

  const [selectedPromo, setSelectedPromo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ✅ Fetch promotions when component mounts
  useEffect(() => {
    dispatch(fetchAllPromotions());
  }, [dispatch]);

  const handleReviewClick = (promo) => {
    setSelectedPromo(promo);
    setIsModalOpen(true);
  };

  // ✅ Approve / Reject Promotion
  const handleAction = async (id, action) => {
    await dispatch(updatePromotionStatus({ id, action }));
    setIsModalOpen(false);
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

        {!loading && adminPromotions?.length === 0 && (
          <div className="text-center py-16 text-gray-400 text-sm">
            No promotions to review 🚀
          </div>
        )}

        {!loading && adminPromotions?.length > 0 && (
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
                    <th className="px-8 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider w-1/5">
                      Date
                    </th>
                    <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider w-1/5">
                      Status
                    </th>
                    <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider text-right w-1/5">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {adminPromotions.map((item, index) => (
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

                      <td className="px-6 py-3 text-right">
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
                            style={{ backgroundColor: "#e63946" }} // red
                          >
                            Rejected
                          </button>
                        ) : item.status?.toLowerCase() === "approved" ? (
                          <button
                            disabled
                            className="inline-flex items-center justify-center px-4 py-2 w-28 text-white text-sm font-medium rounded-lg shadow-md transition-all duration-200"
                            style={{ backgroundColor: "#b0b0b0" }} // light grey
                          >
                            Approved
                          </button>
                        ) : (
                          <span className="inline-flex items-center text-gray-400 italic text-sm">
                            {item.status}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="block md:hidden space-y-4 p-3">
              {adminPromotions.map((item) => (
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
          </>
        )}

        {/* Footer */}
        <div className="p-4 md:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-500 flex justify-between items-center">
          <span>Total {adminPromotions?.length || 0} promotions.</span>
        </div>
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
