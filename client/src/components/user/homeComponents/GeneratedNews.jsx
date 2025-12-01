import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import NewsCard from "../../cards/user/NewsCard";
import { Colors } from "../../../utils/Data";
import { fetchAllNews } from "../../../redux/slices/newsSlice";

const UserGeneratedArticles = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { allNews, loading, error } = useSelector((state) => state.news);
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    dispatch(fetchAllNews());
  }, [dispatch]);

  useEffect(() => {
    // Filter approved and paid news
    const filtered = allNews.filter(
      (news) => news.status === "approved" && news.paymentStatus === "Paid"
    );
    setArticles(filtered);
  }, [allNews]);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 mb-10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          User Generated News
        </h2>
        <button
          style={{ backgroundColor: Colors.primary }}
          className="text-white text-sm font-semibold px-4 py-2 rounded focus:outline-none focus:ring-2"
          onClick={() => navigate("/All-user-news")}
        >
          View All
        </button>
      </div>

      {/* News Grid */}
      {loading ? (
        <p className="text-center py-10 text-gray-600">Loading...</p>
      ) : error ? (
        <p className="text-center py-10 text-red-600">{error}</p>
      ) : articles.length === 0 ? (
        <p className="text-center py-10 text-gray-600">
          No approved & paid news articles yet.
        </p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, idx) => (
            <NewsCard
              key={article._id || idx}
              img={article.media?.url || article.image?.url || "/placeholder.jpg"}
              title={article.title}
              description={article.content || article.description || "No description available"}
              date={article.publishedAt || article.createdAt}
              idx={idx}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserGeneratedArticles;
