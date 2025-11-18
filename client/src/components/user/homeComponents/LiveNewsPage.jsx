import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NewsCard from "../../cards/user/NewsCard";
import Loader from "../../common/user/Loader";
const API_URL = import.meta.env.VITE_API_URL;

const LiveNewsPage = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(`${API_URL}/api/news/world-wide-news`, {
          credentials: "include",
        });
        const data = await res.json();
        setNews(data.articles || []);
      } catch (error) {
        console.error("Error fetching all news:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const handleCardClick = (id) => {
    navigate(`/news/${id}`); // Go to internal detail page
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Title */}
      <h2 className="text-3xl font-bold mb-6 text-gray-900 text-center">
        All Latest News
      </h2>

      {/* Loader or Cards */}
      {loading ? (
        <Loader />
      ) : news.length === 0 ? (
        <p className="text-center text-gray-500">No news available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {news.map((item) => (
            <div
              key={item._id}
              className="cursor-pointer transform hover:scale-[1.02] transition-all duration-300"
              onClick={() => handleCardClick(item._id)}
            >
              <NewsCard
                _id={item._id}
                img={item.image}
                title={item.title}
                description={(item.summary || "").substring(0, 100) + "..."}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LiveNewsPage;
