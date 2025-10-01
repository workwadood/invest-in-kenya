import React, { useState } from "react";
import BusinessFormModal from "./BusinessFormModal";
import { PlusIcon } from "@heroicons/react/24/outline";
import { Colors, statsCardsData, statusColors } from "../../../utils/Data";
import StatCard from "../../../components/common/cards/StatCard"; // reusable StatCard

const Promotions = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [promotionsList, setPromotionsList] = useState([
    { title: "Export Ready Program", businessName: "Tech Co.", status: "Active" },
    { title: "Startup Grant", businessName: "Startup Hub", status: "Pending" },
  ]);

  const handleAddPromotion = (promoData) => {
    const newPromo = {
      title: promoData.title,
      businessName: promoData.businessName,
      description: promoData.description || "",
      status: "Pending",
      validFrom: promoData.validFrom || "N/A",
      validTo: promoData.validTo || "N/A",
      media: promoData.media || null,
    };
    setPromotionsList([newPromo, ...promotionsList]);
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 w-full max-w-8xl mx-auto min-h-screen bg-gray-50 font-sans">

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 mb-12 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {statsCardsData.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Category Highlight */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm mb-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Promotion Category</h2>
        <div className="flex justify-between items-center py-3 px-0 border-t border-gray-200">
          <p className="font-normal text-gray-800">Business Promotions</p>
          <span
            className="px-3 py-1 text-sm font-medium rounded"
            style={{ backgroundColor: Colors.primary, color: "#fff" }}
          >
            Active
          </span>
        </div>
      </div>

      {/* Promotions List */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm divide-y divide-gray-200">
        {promotionsList.length === 0 ? (
          <div className="p-4 text-center text-gray-500">No promotions available.</div>
        ) : (
          promotionsList.map((promo, idx) => (
            <div 
              key={idx}
              className="flex justify-between items-center px-6 py-4 cursor-pointer hover:bg-gray-50 transition"
              onClick={() => console.log("Viewing promotion:", promo.title)}
            >
              <div>
                <h3 className="font-medium text-gray-800">{promo.title}</h3>
                <p className="text-sm text-gray-600">{promo.businessName}</p>
              </div>
              <span
                className={`px-3 py-1 text-sm font-medium rounded ${statusColors[promo.status] || "bg-gray-500 text-white"}`}
              >
                {promo.status}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center mt-6 gap-4">
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-2 rounded shadow-md font-medium text-base flex items-center gap-2"
          style={{ backgroundColor: Colors.primary, color: "#fff" }}
        >
          <PlusIcon className="w-5 h-5" /> Add Promotion
        </button>
      </div>

      {/* Promotion Modal */}
      <BusinessFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddPromotion}
      />
    </div>
  );
};

export default Promotions;
