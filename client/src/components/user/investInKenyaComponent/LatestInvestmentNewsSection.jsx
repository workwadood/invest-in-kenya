import React, { useState, useEffect } from "react";
import NewsCard from "../../cards/user/LatestNewsCard";
import { Colors } from "../../../utils/Data";
const API_URL = import.meta.env.VITE_API_URL;

const LatestInvestmentNewsSection = () => {
  const [newsData, setNewsData] = useState([]); // all fetched data
  const [visibleCount, setVisibleCount] = useState(6); // show only 6 initially
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  // 🔹 Fetch Kenya News from backend
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(`${API_URL}/api/news/kenya-news`);
        const data = await res.json();
        console.log("Fetched Kenya News:", data);
        setNewsData(data.articles || []); // depends on your backend response
      } catch (error) {
        console.error("Error fetching Kenya news:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  // 🔹 Determine which news to show (first 6 or all)
  const displayedNews = showAll ? newsData : newsData.slice(0, visibleCount);

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1">
        {/* 🔸 Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-10 text-center">
          Latest Investment News (Kenya)
        </h2>

        {/* 🔹 News Cards Grid */}
        {loading ? (
          <p className="text-center text-gray-500">Loading Kenya News...</p>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayedNews.length > 0 ? (
                displayedNews.map((news, index) => {
                  const image =
                    typeof news.image === "string" && news.image.trim() !== ""
                      ? news.image
                      : "https://t4.ftcdn.net/jpg/07/91/22/59/240_F_791225927_caRPPH99D6D1iFonkCRmCGzkJPf36QDw.jpg";

                  return (
                    <NewsCard
                      key={index}
                      image={image}
                      title={news.title || "Untitled News"}
                      description={
                        (
                          news.description || "No description available."
                        ).substring(0, 100) + "..."
                      }
                      link={news.link}
                    />
                  );
                })
              ) : (
                <p className="text-center text-gray-500 col-span-full">
                  No Kenya news available right now.
                </p>
              )}
            </div>

            {/* 🔸 Show More / Show Less Button */}
            {newsData.length > 6 && (
              <div className="flex justify-center mt-10">
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="text-white py-3 px-8 rounded-lg font-semibold transition hover:opacity-90"
                  style={{ backgroundColor: Colors.primary }}
                >
                  {showAll ? "Show Less" : "Show All"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default LatestInvestmentNewsSection;
