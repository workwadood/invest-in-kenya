import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  fetchPromotionsByUser,
  fetchPublicPromotions,
} from "../../../redux/slices/promotionsSlice";
import NewsCard from "../../cards/user/NewsCard";
import { Colors } from "../../../utils/Data";

const UserGeneratedNews = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.user);
  const { list, publicPromotions, loading, error } = useSelector(
    (state) => state.promotions
  );

  useEffect(() => {
    // Always fetch public promotions
    dispatch(fetchPublicPromotions());

    // Fetch user promotions if logged in
    if (user?._id) {
      dispatch(fetchPromotionsByUser(user._id));
    }
  }, [user, dispatch]);

  // Merge user-specific and public promotions
  const promotions = [
    ...(publicPromotions || []),
    ...(user?._id ? list : []),
  ];

  // Filter approved and paid promotions
  const approvedPromotions = promotions.filter(
    (p) => p?.status === "approved" && p?.paymentStatus === "Paid"
  );

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 mb-10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Business Promotion Ads
        </h2>
        <button
          style={{ backgroundColor: Colors.primary }}
          className="text-white text-sm font-semibold px-4 py-2 rounded focus:outline-none focus:ring-2"
          onClick={() => navigate("/business-promotions")}
        >
          View All
        </button>
      </div>

      {/* Loading / Error / Empty / Grid */}
      {loading ? (
        <p className="text-center py-10 text-gray-600 animate-pulse">
          Loading...
        </p>
      ) : error ? (
        <p className="text-center py-10 text-red-500">
          Error: {error.toString()}
        </p>
      ) : approvedPromotions.length === 0 ? (
        <p className="text-center py-10 text-gray-600">
          No Business promotions yet.
        </p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {approvedPromotions.map((promo, idx) => (
            <NewsCard
              key={promo._id || idx}
              img={promo.media?.url || promo.image?.url || "/placeholder.jpg"}
              title={promo.title}
              description={
                promo.content || promo.description || "No description available"
              }
              date={promo.validFrom || promo.createdAt}
              idx={idx}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserGeneratedNews;
