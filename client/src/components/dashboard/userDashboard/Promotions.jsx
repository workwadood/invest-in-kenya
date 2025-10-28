import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchPromotionsByUser,
  addPromotion,
} from "../../../redux/slices/promotionsSlice";
import BusinessFormModal from "../../modal/BusinessFormModal";
import { PlusIcon } from "@heroicons/react/24/outline";
import { Colors, statsCardsData } from "../../../utils/Data";
import StatCard from "../../cards/dashboard/StatCard";
import PromotionItem from "./PromotionItem";

const Promotions = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPromo, setSelectedPromo] = useState(null);
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.user);
  const { list: promotionsList, loading, error } = useSelector(
    (state) => state.promotions
  );

  useEffect(() => {
    if (user && user._id) {
      dispatch(fetchPromotionsByUser(user._id));
    }
  }, [dispatch, user]);

  const handleAddPromotion = async (promoData) => {
    if (!user?._id) return alert("User not found!");
    dispatch(addPromotion({ promoData, userId: user._id }))
      .unwrap()
      .then(() => {
        alert("Business submitted successfully!");
        setIsModalOpen(false);
      })
      .catch((err) => {
        alert(err.message || "Something went wrong!");
      });
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 w-full max-w-8xl mx-auto min-h-screen bg-gray-50 font-sans">
      {/* ===== Header ===== */}
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Business Promotions Management
        </h1>
        <p className="text-base sm:text-lg text-gray-500 mt-1">
          Oversee and manage all active, pending, and draft promotional programs.
        </p>
      </header>

      {/* ===== Stats Cards ===== */}
      <div className="grid grid-cols-1 mb-10 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statsCardsData.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* ===== Header Controls ===== */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-3">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
          All Promotions ({promotionsList?.length || 0})
        </h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 rounded-lg shadow-lg font-semibold text-base flex items-center gap-2 transition duration-150 ease-in-out transform hover:scale-[1.02] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-opacity-50"
          style={{
            backgroundColor: Colors.primary,
            color: "#fff",
            borderColor: Colors.primary,
            "--tw-ring-color": Colors.primary,
          }}
        >
          <PlusIcon className="w-5 h-5" />
          Add New Promotion
        </button>
      </div>

      {/* ===== Filter Section ===== */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-md mb-8">
        <div className="flex justify-between items-center">
          <h3 className="text-base sm:text-lg font-medium text-gray-700">
            Category Filter:
          </h3>
          <span
            className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ring-2 ring-inset"
            style={{
              backgroundColor: Colors.primary + "1A",
              color: Colors.primary,
              "--tw-ring-color": Colors.primary + "80",
            }}
          >
            Business Promotions
          </span>
        </div>
      </div>

      {/* ===== Promotion List ===== */}
      {loading ? (
        <div className="p-10 text-center text-gray-500 text-lg animate-pulse">
          Loading promotions...
        </div>
      ) : error ? (
        <div className="p-10 text-center text-red-500 text-lg">
          {error || "Error loading promotions."}
        </div>
      ) : promotionsList.length === 0 ? (
        <div className="p-10 text-center text-gray-500 text-lg">
          <p className="mb-2">No promotions have been created yet.</p>
          <p>Click “Add New Promotion” to get started!</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
          <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
            <ul className="divide-y divide-gray-100">
              {promotionsList.map((promo, idx) => (
                <PromotionItem
                  key={idx}
                  promo={promo}
                  onClick={() => setSelectedPromo(promo)}
                />
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* ===== Add Promotion Modal ===== */}
      <BusinessFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddPromotion}
      />

      {/* ===== Promotion Details Modal ===== */}
      {selectedPromo && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
          <div className="bg-white p-6 rounded-xl w-full max-w-md relative shadow-xl">
            <button
              onClick={() => setSelectedPromo(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 font-bold text-lg"
            >
              ✕
            </button>

            <h2 className="text-xl font-bold mb-2 text-gray-900">
              {selectedPromo.title}
            </h2>
            <p className="text-sm text-gray-600 mb-1">
              <strong>Business:</strong> {selectedPromo.businessName}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <strong>Status:</strong> {selectedPromo.status}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <strong>Payment:</strong>{" "}
              <span
                className={`font-medium ${
                  selectedPromo.paymentStatus === "Paid"
                    ? "text-green-600"
                    : "text-red-500"
                }`}
              >
                {selectedPromo.paymentStatus || "Unpaid"}
              </span>
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <strong>Valid From:</strong> {selectedPromo.validFrom}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <strong>Valid To:</strong>{" "}
              {selectedPromo.validTo === "N/A"
                ? "Ongoing"
                : selectedPromo.validTo}
            </p>

            {selectedPromo.description && (
              <p className="mt-3 text-gray-700 text-sm leading-relaxed">
                {selectedPromo.description}
              </p>
            )}

            {selectedPromo.media && (
              <img
                src={selectedPromo.media}
                alt={selectedPromo.title}
                className="mt-4 rounded-md w-full h-48 object-cover"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Promotions;
