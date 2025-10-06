import React, { useState } from "react";
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import { businessPromotionData, Colors } from "../../../utils/Data";
import Modal from "../user/NewsModal";
import ReviewBusinessModalContent from "./ReviewBusinessModalContent";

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
        <HiOutlineRocketLaunch size={28} style={{ color: Colors.primary }} />
        Business Promotions Review
      </h1>

      <div className="bg-white shadow-xl rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-4 md:p-6">
          <h2 className="text-lg md:text-xl font-semibold text-gray-700 mb-4">
            Pending Promotions
          </h2>
        </div>

        {/* Desktop Table */}
        <div className="overflow-x-auto hidden md:block">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider w-1/4">
                  Title
                </th>
                <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider">
                  Company
                </th>
                <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider text-center">
                  Status
                </th>
                <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 tracking-wider text-right">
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
                    className={`transition duration-150 ease-in-out ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="px-6 py-3 font-medium text-gray-700">
                      {item.title}
                    </td>
                    <td className="px-6 py-4 text-gray-600 font-medium">
                      {item.company}
                    </td>
                    <td className="px-6 py-4 text-gray-500 text-sm">
                      {item.date}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase border ${getStatusClasses(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {item.status === "Pending" ? (
                        <button
                          onClick={() => handleReviewClick(item)}
                          className="inline-flex items-center justify-center px-4 py-2 text-white text-sm font-medium rounded-lg shadow-md hover:opacity-90 transition duration-200 transform hover:scale-[1.03]"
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

        {/* Mobile View */}
        <div className="block md:hidden space-y-4 p-3">
          {promotions.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col gap-2"
            >
              <h3 className="text-sm font-bold text-gray-800">{item.title}</h3>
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
                    className="px-3 py-1.5 text-xs text-white rounded-md font-semibold hover:opacity-90 transition"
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
