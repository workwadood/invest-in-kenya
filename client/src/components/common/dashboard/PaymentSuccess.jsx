import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { fetchPromotionsByUser } from "../../../redux/slices/promotionsSlice";

const PaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const promotionId = urlParams.get("promotionId");

    const markPaid = async () => {
      if (!promotionId || !user?._id) return navigate("/user-dashboard");

      try {
        await axios.put(
          `http://localhost:5000/api/payment/mark-paid/${promotionId}`,
          {},
          { withCredentials: true }
        );

        dispatch(fetchPromotionsByUser(user._id));
        setLoading(false);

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
            <p className="text-gray-600">Redirecting to your promotions...</p>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentSuccess;
