import React, { useState } from "react";
import axios from "axios";
import { Colors } from "../../../utils/Data";

const PromotionItem = ({ promo }) => {
  const [paymentStatus, setPaymentStatus] = useState(promo.paymentStatus);

  const handlePayNow = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/payment/create-checkout-session",
        {
          promotionId: promo._id,
          amount: promo.investmentAmount || 1000,
        },
        { withCredentials: true } // ✅ send cookie for auth
      );

      // Redirect to Stripe checkout
      window.location.href = response.data.url;
    } catch (err) {
      console.error("Payment error:", err.response?.data || err.message);
      alert("Error initiating payment. Make sure you are logged in.");
    }
  };

  return (
    <li className="p-6 bg-white rounded-xl shadow-lg flex justify-between items-center space-x-6 border border-gray-100">
      <div className="flex flex-col space-y-2">
        <h4 className="text-lg font-bold text-gray-900">{promo.title}</h4>
        <p className="text-sm text-gray-500">{promo.businessName}</p>
        <div className="text-sm flex flex-wrap gap-2">
          <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-medium">
            Status: {promo.status}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full font-medium ${
              paymentStatus === "Paid"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-700"
            }`}
          >
            {paymentStatus || "Unpaid"}
          </span>
        </div>
      </div>

      {promo.status?.toLowerCase() === "approved" &&
        paymentStatus !== "Paid" && (
          <button
            onClick={handlePayNow}
            className="px-5 py-2 text-white font-semibold rounded-lg shadow-md hover:opacity-90 transition"
            style={{ backgroundColor: Colors.primary }}
          >
            Pay Now
          </button>
        )}
    </li>
  );
};

export default PromotionItem;
