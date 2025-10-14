import React, { useState } from "react";
import BusinessFormModal from "../../modal/BusinessFormModal";
import { PlusIcon } from "@heroicons/react/24/outline";
import {
  Colors,
  statsCardsData,
  businessPromotionData,
} from "../../../utils/Data";
import StatCard from "../../cards/dashboard/StatCard";
import PromotionItem from "./PromotionItem";

const Promotions = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [promotionsList, setPromotionsList] = useState(businessPromotionData);
  const [selectedPromo, setSelectedPromo] = useState(null); // 👈 new state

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
    setPromotionsList((prevList) => [newPromo, ...prevList]);
    setIsModalOpen(false);
  };

  const primaryColor = Colors.primary || "#4F46E5";

  return (
    <div className="p-4 sm:p-6 lg:p-8 w-full max-w-8xl mx-auto min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Business Promotions Management
        </h1>
        <p className="text-base sm:text-lg text-gray-500 mt-1">
          Oversee and manage all active, pending, and draft promotional programs.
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

      {/* Scrollable Promotions List */}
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
                <PromotionItem
                  key={idx}
                  promo={promo}
                  onClick={() => setSelectedPromo(promo)} // 👈 handle click
                />
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Add Promotion Modal */}
      <BusinessFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddPromotion}
      />

      {/* View Promotion Modal */}
      {selectedPromo && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded-xl w-96 relative">
            <button
              onClick={() => setSelectedPromo(null)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 font-bold text-lg"
            >
              ✕
            </button>
            <h2 className="text-xl font-bold mb-2">{selectedPromo.title}</h2>
            <p className="mb-1">
              <strong>Business:</strong> {selectedPromo.businessName}
            </p>
            <p className="mb-1">
              <strong>Status:</strong> {selectedPromo.status}
            </p>
            <p className="mb-1">
              <strong>Valid From:</strong> {selectedPromo.validFrom}
            </p>
            <p className="mb-1">
              <strong>Valid To:</strong> {selectedPromo.validTo}
            </p>
            {selectedPromo.description && (
              <p className="mt-2">
                <strong>Description:</strong> {selectedPromo.description}
              </p>
            )}
            {selectedPromo.media && (
              <img
                src={selectedPromo.media}
                alt={selectedPromo.title}
                className="mt-2 rounded-md"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Promotions;
