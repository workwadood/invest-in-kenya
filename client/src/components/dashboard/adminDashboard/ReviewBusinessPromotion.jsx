import React, { useState } from "react";
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import Modal from "../../modal/NewsModal";
import ReviewBusinessModalContent from "../../modal/ReviewBusinessModalContent";
import {
  businessPromotionData,
  getStatusClasses,
  Colors,
} from "../../../utils/Data";

const ReviewBusinessPromotion = () => {
  const [promotions, setPromotions] = useState(businessPromotionData);
  const [selectedPromo, setSelectedPromo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleReviewClick = (promo) => {
    setSelectedPromo(promo);
    setIsModalOpen(true);
  };

  const handleAction = (id, action) => {
    setPromotions((prev) =>
      prev.map((promo) =>
        promo.id === id ? { ...promo, status: action } : promo
      )
    );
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

        {/* Empty State */}
        {promotions.length === 0 ? (
          <div className="text-center py-16 text-gray-400 text-sm">
            No promotions to review 🚀
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="overflow-x-auto hidden md:block">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider w-1/5">
                      Title
                    </th>
                    <th className="px-38 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider w-1/5 text-left">
                      Company
                    </th>
                    <th className="px-8 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider  w-1/5">
                      Date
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
                    {promotions.map((item, index) => (
                      <tr
                        key={item.id}
                        className={`transition duration-200 ease-in-out hover:bg-gray-50 ${
                          index % 2 === 0 ? "bg-white" : "bg-gray-50"
                        }`}
                      >
                        <td className="px-6 py-3 font-medium text-gray-700 truncate">
                          {item.title}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {item.company}
                        </td>
                        <td className="px-6 py-4 text-gray-500 text-sm">
                          {item.date}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase border ${getStatusClasses(
                              item.status
                            )} transition-all duration-200`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="px-6 py-3 text-right">
                          {item.status === "Pending" ? (
                            <button
                              onClick={() => handleReviewClick(item)}
                              className="inline-flex items-center justify-center px-4 py-2 text-white text-sm font-medium rounded-lg shadow-md hover:opacity-90 active:scale-95 transition-all duration-200"
                              style={{ backgroundColor: Colors.primary }}
                            >
                              Review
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
            </div>

            {/* Mobile Cards */}
            <div className="block md:hidden space-y-4 p-3">
              {promotions.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col gap-2 hover:shadow-md transition-all duration-200"
                >
                  <h3 className="text-sm font-bold text-gray-800">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500">
                    Company: <span className="font-medium">{item.company}</span>
                  </p>
                  <p className="text-xs text-gray-500">
                    Date: <span className="font-medium">{item.date}</span>
                  </p>

                  <div className="flex justify-between items-center mt-2">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-semibold uppercase border ${getStatusClasses(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                    {item.status === "Pending" ? (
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
          <span>Total {promotions.length} promotions.</span>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Review Business Promotion"
      >
        {selectedPromo && (
          <ReviewBusinessModalContent
            promo={selectedPromo}
            onApprove={() => handleAction(selectedPromo.id, "Approved")}
            onReject={() => handleAction(selectedPromo.id, "Rejected")}
          />
        )}
      </Modal>
    </div>
  );
};

export default ReviewBusinessPromotion;
