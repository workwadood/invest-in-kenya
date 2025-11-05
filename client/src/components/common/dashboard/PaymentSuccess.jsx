import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { fetchPromotionsByUser } from "../../../redux/slices/promotionsSlice";
import { fetchNewsByUser } from "../../../redux/slices/newsSlice";
const API_URL = import.meta.env.VITE_API_URL;

const PaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const promotionId = urlParams.get("promotionId");
    const newsId = urlParams.get("newsId");

    const markPaid = async () => {
      if ((!promotionId && !newsId) || !user?._id) return navigate("/user-dashboard");

      try {
        if (promotionId) {
          await axios.put(
            `${API_URL}/api/payment/mark-paid/${promotionId}`,
            {},
            { withCredentials: true }
          );
          dispatch(fetchPromotionsByUser(user._id));
        }

        if (newsId) {
          await axios.put(
            `${API_URL}/api/payment/mark-news-paid/${newsId}`,
            {},
            { withCredentials: true }
          );
          dispatch(fetchNewsByUser(user._id));
        }

        setLoading(false);

        // Redirect after 2 seconds
        setTimeout(() => navigate("/user-dashboard"), 2000);
      } catch (err) {
        console.error("Error marking paid:", err.response?.data || err.message);
        setLoading(false);
      }
    };

    markPaid();
  }, [location, navigate, dispatch, user]);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        {loading ? (
          <>
            <h1 className="text-2xl font-bold text-gray-700 mb-2">
              Processing Payment...
            </h1>
            <p className="text-gray-500">Please wait a moment</p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-green-600 mb-2">
              Payment Successful 🎉
            </h1>
            <p className="text-gray-600">Redirecting to your dashboard...</p>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentSuccess;
