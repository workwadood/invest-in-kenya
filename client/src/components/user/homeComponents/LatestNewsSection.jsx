import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NewsCard from "../../cards/user/NewsCard";
import { Colors } from "../../../utils/Data";
const API_URL = import.meta.env.VITE_API_URL;

const LatestNewsSection = () => {
  const [visibleNews, setVisibleNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(`${API_URL}/api/news/world-wide-news`, {
          credentials: "include",
        });

        if (!res.ok) throw new Error("Failed to fetch news");
        const data = await res.json();

        if (data.articles && data.articles.length > 0) {
          setVisibleNews(data.articles);
        } else {
          setError("No news yet!");
        }
      } catch (err) {
        setError("No news yet!");
        console.error("Error fetching news:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
    const interval = setInterval(fetchNews, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 mb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Latest News
        </h2>
        <button
          style={{ backgroundColor: Colors.primary }}
          className="text-white text-sm font-semibold px-4 py-2 rounded focus:outline-none focus:ring-2"
          onClick={() => navigate(`/livePage`)}
        >
          View All
        </button>
      </div>

      {/* Loading / Error / News Grid */}
      {loading ? (
        <div className="text-center py-10 text-gray-500 text-lg font-medium animate-pulse">
          Loading news...
        </div>
      ) : error ? (
        <div className="text-center py-10 text-gray-400 text-lg font-medium">
          {error}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {visibleNews.slice(0, 6).map((item) => {
            const cleanContent = item.content
              ?.replace(/<script.*?<\/script>/g, "")
              ?.replace(/<style.*?<\/style>/g, "")
              ?.replace(/<\/?[^>]+>/g, "")
              ?.trim();

            return (
              <NewsCard
                key={item._id}
                _id={item._id}
                img={item.image}
                title={item.title}
                description={
                  item.content
                    ? (cleanContent || item.summary)?.substring(0, 200) + "..."
                    : (item.summary || "No preview available").substring(0, 100) +
                      "..."
                }
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LatestNewsSection;
