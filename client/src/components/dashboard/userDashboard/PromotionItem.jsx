import React, { useState } from "react";
import axios from "axios";
import { Colors } from "../../../utils/Data";
const API_URL = import.meta.env.VITE_API_URL;

const PromotionItem = ({ promo }) => {
  const [paymentStatus, setPaymentStatus] = useState(promo.paymentStatus);

  const handlePayNow = async () => {
    try {
      const response = await axios.post(
       `${API_URL}/api/payment/create-checkout-session`,
        {
          promotionId: promo._id,
          amount: promo.investmentAmount || 1000,
        },
        { withCredentials: true }
      );
      window.location.href = response.data.url; // 🔗 Redirect to Stripe checkout
    } catch (err) {
      console.error("Payment error:", err.response?.data || err.message);
      alert("Error initiating payment. Make sure you are logged in.");
    }
  };

  return (
    <tr className="hover:bg-gray-50 transition">
      {/* Business Name */}
      <td className="px-6 py-3 text-gray-800 font-medium">
        {promo.businessName}
      </td>
      {/* Title */}
      <td className="px-6 py-3 text-gray-700">{promo.title}</td>

      {/* Status */}
      <td className="px-6 py-3">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            promo.status === "Approved"
              ? "bg-green-100 text-green-700"
              : promo.status === "Pending"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {promo.status}
        </span>
      </td>

      {/* Payment Status */}
      <td className="px-6 py-3">
        <span
          className={`font-semibold ${
            paymentStatus === "Paid" ? "text-green-600" : "text-red-500"
          }`}
        >
          {paymentStatus || "Unpaid"}
        </span>
      </td>

      {/* Action */}
      <td className="px-6 py-3 text-center">
        {promo.status?.toLowerCase() === "approved" &&
        paymentStatus !== "Paid" ? (
          <button
            onClick={handlePayNow}
            className="px-4 py-1.5 text-sm font-semibold rounded-lg shadow-md hover:shadow-lg transition"
            style={{ backgroundColor: Colors.primary, color: "#fff" }}
          >
            Pay Now
          </button>
        ) : (
          <span className="text-gray-400 text-sm">—</span>
        )}
      </td>
    </tr>
  );
};

export default PromotionItem;
