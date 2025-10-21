import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NewsCard from "../../cards/user/NewsCard";
import { Colors } from "../../../utils/Data";

const LatestNewsSection = () => {
  const [visibleNews, setVisibleNews] = useState([]);
  const navigate = useNavigate();

  // Fetch published news from backend
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/news/world-wide-news");
        const data = await res.json();
        console.log("Fetched Data:", data);
        setVisibleNews((data.articles || []).slice(0, 6)); // show only first 6
      } catch (error) {
        console.error("Error fetching news:", error);
      }
    };
    

    fetchNews();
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
          View All News
        </button>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {visibleNews.map((item) => (
          <NewsCard
            key={item.id}
            img={item.image}
            title={item.title}
            description={(item.description || "").substring(0, 100) + "..."}
            date={new Date(item.publishedAt).toLocaleDateString()}
            idx={item.link} // since external, use link
          />
        ))}
      </div>
    </div>
  );
};

export default LatestNewsSection;
