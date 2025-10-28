import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPromotionsByUser,
  fetchPublicPromotions,
} from "../../../redux/slices/promotionsSlice";
import NewsCard from "../../cards/user/NewsCard";

const UserGeneratedNews = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const { list, publicPromotions, loading, error } = useSelector(
    (state) => state.promotions
  );

  // ✅ Pick correct promotions based on user
  const promotions = user?._id ? list : publicPromotions || [];

  useEffect(() => {
    if (user?._id) {
      dispatch(fetchPromotionsByUser(user._id));
    } else {
      dispatch(fetchPublicPromotions());
    }
  }, [user, dispatch]);

  // 🔍 Debug — check what’s coming from API
  console.log("🔍 Promotions:", promotions);

  // ✅ Filter only approved + paid
 
  const approvedPromotions = promotions.filter(
    (p) => p?.status === "approved" && p?.paymentStatus === "Paid"
  );

  if (loading)
    return <p className="text-center py-10 text-gray-600">Loading...</p>;

  if (error)
    return (
      <p className="text-center py-10 text-red-500">
        Error: {error.toString()}
      </p>
    );

  if (!approvedPromotions.length)
    return (
      <p className="text-center py-10 text-gray-600">
        No approved promotions yet.
      </p>
    );

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 mb-10">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
        User-Generated News
      </h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {approvedPromotions.map((promo, idx) => (
          <NewsCard
            key={promo._id || idx}
            img={promo.media?.url || promo.image?.url || "/placeholder.jpg"}
            title={promo.title}
            description={promo.content || promo.description || "No description"}
            date={promo.validFrom || promo.createdAt}
            idx={idx}
          />
        ))}
      </div>
    </div>
  );
};

export default UserGeneratedNews;
