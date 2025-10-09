import React, { useState } from "react";
import BusinessFormModal from "../../modal/BusinessFormModal";
import { PlusIcon } from "@heroicons/react/24/outline";
import {
  Colors,
  statsCardsData,
  statusColors,
  businessPromotionData,
} from "../../../utils/Data";
import StatCard from "../../cards/dashboard/StatCard";

const Promotions = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [promotionsList, setPromotionsList] = useState(businessPromotionData);

  const handleAddPromotion = (promoData) => {
    const newPromo = {
      title: promoData.title,
      businessName: promoData.businessName,
      description: promoData.description || "",
      status: "Pending",
      validFrom: promoData.validFrom || new Date().toISOString().slice(0, 10),
      validTo: promoData.validTo || "N/A",
      media: promoData.media || null,
    };
    setPromotionsList([newPromo, ...promotionsList]);
    setIsModalOpen(false);
  };

  const primaryColor = Colors.primary || "#4F46E5";

  // ✅ color classes for fixed-size badges
  const getStatusColorClasses = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 ring-1 ring-inset ring-green-200";
      case "Pending":
        return "bg-blue-100 text-blue-800 ring-1 ring-inset ring-blue-200"; // same as Approved
      case "Approved":
        return "bg-blue-100 text-blue-800 ring-1 ring-inset ring-blue-200";
      case "Draft":
        return "bg-gray-100 text-gray-800 ring-1 ring-inset ring-gray-200";
      case "Expired":
        return "bg-red-100 text-red-800 ring-1 ring-inset ring-red-200";
      default:
        return (
          statusColors[status] ||
          "bg-indigo-100 text-indigo-800 ring-1 ring-inset ring-indigo-200"
        );
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 w-full max-w-8xl mx-auto min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Business Promotions Management
        </h1>
        <p className="text-base sm:text-lg text-gray-500 mt-1">
          Oversee and manage all active, pending, and draft promotional
          programs.
        </p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 mb-10 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statsCardsData.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-3">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
          All Promotions ({promotionsList.length})
        </h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 rounded-lg shadow-lg font-semibold text-base flex items-center gap-2 transition duration-150 ease-in-out transform hover:scale-[1.02] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-opacity-50"
          style={{
            backgroundColor: primaryColor,
            color: "#fff",
            borderColor: primaryColor,
            "--tw-ring-color": primaryColor,
          }}
        >
          <PlusIcon className="w-5 h-5" />
          Add New Promotion
        </button>
      </div>

      {/* Category Tag */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-md mb-8">
        <div className="flex justify-between items-center">
          <h3 className="text-base sm:text-lg font-medium text-gray-700">
            Category Filter:
          </h3>
          <span
            className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ring-2 ring-inset"
            style={{
              backgroundColor: primaryColor + "1A",
              color: primaryColor,
              "--tw-ring-color": primaryColor + "80",
            }}
          >
            Business Promotions
          </span>
        </div>
      </div>

      {/* ✅ Scrollable Promotions List */}
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
        {promotionsList.length === 0 ? (
          <div className="p-10 text-center text-gray-500 text-lg">
            <p className="mb-2">No promotions have been created yet.</p>
            <p>Click "Add New Promotion" to get started!</p>
          </div>
        ) : (
          <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
            <ul className="divide-y divide-gray-100">
              {promotionsList.map((promo, idx) => (
                <li
                  key={idx}
                  className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 px-4 sm:px-6 py-4 transition duration-150 ease-in-out hover:bg-indigo-50/50 cursor-pointer"
                >
                  {/* Left side */}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-base sm:text-lg text-gray-900 truncate">
                      {promo.title}
                    </p>
                    <p className="text-sm text-gray-500 mt-0.5 truncate">
                      {promo.businessName}
                    </p>
                  </div>

                  {/* ✅ Fixed-size Status Badge + Date */}
                  <div className="flex flex-wrap sm:flex-nowrap justify-between sm:justify-end items-center gap-2 sm:gap-4 w-full sm:w-auto">
                    <span
                      className={`inline-flex items-center justify-center w-28 h-8 text-xs sm:text-sm font-medium rounded-full ${getStatusColorClasses(
                        promo.status
                      )}`}
                    >
                      {promo.status}
                    </span>

                    <div className="text-xs sm:text-sm text-gray-700 font-medium">
                      Valid Till:{" "}
                      {promo.validTo === "N/A" ? "Ongoing" : promo.validTo}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Modal */}
      <BusinessFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddPromotion}
      />
    </div>
  );
};

export default Promotions;
