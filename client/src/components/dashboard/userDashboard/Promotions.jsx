import React, { useState, useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchPromotionsByUser,
  addPromotion,
} from "../../../redux/slices/promotionsSlice";
import BusinessFormModal from "../../modal/BusinessFormModal";
import { PlusIcon } from "@heroicons/react/24/outline";
import { Colors } from "../../../utils/Data";
import StatCard from "../../cards/dashboard/StatCard";
import PromotionItem from "./PromotionItem";

const Promotions = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPromo, setSelectedPromo] = useState(null);
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.user);
  const {
    list: promotionsList = [],
    loading,
    error,
  } = useSelector((state) => state.promotions);

  // 🧠 Fetch user promotions
  useEffect(() => {
    if (user && user._id) {
      dispatch(fetchPromotionsByUser(user._id));
    }
  }, [dispatch, user]);

  // 📊 Dynamic stats
  const stats = useMemo(() => {
    const totalPromotions = promotionsList.length;
    const publishedPromotions = promotionsList.filter(
      (p) => p.status?.toLowerCase() === "published"
    ).length;

    const totalPayments = promotionsList.filter(
      (item) => item.paymentStatus === "Paid"
    ).length;

    return {
      totalPromotions,
      publishedPromotions,
      totalPayments,
    };
  }, [promotionsList]);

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

  // Helper for status colors (used in mobile view)
  const getStatusClasses = (status) => {
    const base =
      "inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium";
    switch (status?.toLowerCase()) {
      case "published":
        return `${base} bg-green-100 text-green-800`;
      case "pending":
        return `${base} bg-yellow-100 text-yellow-800`;
      case "draft":
        return `${base} bg-gray-100 text-gray-800`;
      default:
        return `${base} bg-red-100 text-red-800`;
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 w-full max-w-8xl mx-auto min-h-screen bg-gray-50 font-sans">
      {/* ===== Header ===== */}
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Business Promotions Management
        </h1>
        <p className="text-base sm:text-lg text-gray-500 mt-1">
          Oversee and manage all active, pending, and draft promotional
          programs.
        </p>
      </header>

      {/* 🔢 Dynamic Stats Cards */}
      <div className="grid grid-cols-1 mb-8 lg:grid-cols-3 gap-4">
        <StatCard
          title="Your Submitted Promotions"
          value={stats.totalPromotions}
          change="+0 Today"
          icon="promotion"
        />
        <StatCard
          title="Published Promotions"
          value={stats.totalPromotions}
          change="+0 Published"
          icon="news"
        />
        <StatCard
          title="Total Payments"
          value={`$${stats.totalPayments * 10}`}
          change={`${stats.totalPayments} Paid`}
          icon="activity"
        />
      </div>

      {/* ===== Header Controls ===== */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-3">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
          All Promotions ({promotionsList?.length || 0})
        </h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 rounded-lg shadow-lg font-semibold text-base flex items-center gap-2 transition duration-150 ease-in-out transform hover:scale-[1.02] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-opacity-50 w-full sm:w-auto justify-center" // Added w-full and justify-center for mobile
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

      {/* ===== Promotion List: DESKTOP TABLE VIEW (md:block) ===== */}
      <div className="hidden md:block bg-white rounded-xl shadow-lg overflow-x-auto">
        <table className="min-w-full table-auto text-left text-sm">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-3">Business Name</th>
              <th className="px-6 py-3">Title</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Payment</th>
              <th className="px-6 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
                  Loading promotions...
                </td>
              </tr>
            ) : promotionsList.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-6 text-gray-500 font-medium"
                >
                  No data available
                </td>
              </tr>
            ) : (
              promotionsList.map((promo) => (
                <PromotionItem key={promo._id} promo={promo} />
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ===== Promotion List: MOBILE CARD VIEW (md:hidden) ===== */}
      <div className="md:hidden space-y-4">
        {loading ? (
          <div className="text-center py-6 text-gray-500">
            Loading promotions...
          </div>
        ) : promotionsList.length === 0 ? (
          <div className="text-center py-6 text-gray-500 font-medium">
            No data available
          </div>
        ) : (
          promotionsList.map((promo) => (
            <div
              key={promo._id}
              className="bg-white p-4 rounded-xl shadow-md border border-gray-100"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-base font-bold text-gray-900 pr-2">
                  {promo.title}
                </h3>
                <span className={getStatusClasses(promo.status)}>
                  {promo.status}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-2">
                <span className="font-semibold">Business:</span>{" "}
                {promo.businessName}
              </p>

              <div className="grid grid-cols-2 gap-y-2 text-sm pb-3 border-b border-gray-100 mb-3">
                <p className="text-gray-500 font-medium">Payment Status:</p>
                <p
                  className={`font-semibold text-right ${
                    promo.paymentStatus === "Paid"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {promo.paymentStatus || "Unpaid"}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setSelectedPromo(promo)}
                  className="px-3 py-1 text-xs rounded-lg text-white font-medium hover:opacity-90 flex-1 sm:flex-none"
                  style={{ backgroundColor: Colors.primary }}
                >
                  View Details
                </button>
                {/* Assuming PromotionItem handles other actions like Pay Now, but here we just show a button as an example */}
                {/* If the PromotionItem logic is needed, you'd integrate it here */}
              </div>
            </div>
          ))
        )}
      </div>

      {/* ===== Add Promotion Modal (unchanged) ===== */}
      <BusinessFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddPromotion}
      />

      {/* ===== Promotion Details Modal (unchanged - now a common component) ===== */}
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
