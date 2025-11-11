import React, { useState, useEffect } from "react";
import { Colors } from "../../../utils/Data";
import NewsCard from "../../cards/user/NewsCard";
import { Link } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;

const categories = [
  "All",
  "Business",
  "Politics",
  "Technology",
  "Health",
  "Sports",
  "Education",
  "Environment",
];

const WhyKenyaSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [news, setNews] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchKenyaNews = async () => {
      try {
        const categoryParam =
          activeCategory && activeCategory !== "All"
            ? `?category=${activeCategory.toLowerCase()}`
            : "";
        const res = await fetch(
          `${API_URL}/api/news/kenya-news${categoryParam}`
        );
        const data = await res.json();
        setNews(data.articles || []);
      } catch (err) {
        console.error("Error fetching Kenya news:", err);
      }
    };

    fetchKenyaNews();
  }, [activeCategory]);

  // limit visible news to 6 unless showAll is true
  const visibleNews = showAll ? news : news.slice(0, 6);

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-12 py-3">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Kenya</h2>
          <p className="text-lg text-gray-600">
            Explore Kenya’s latest developments across industries and
            innovation.
          </p>
        </div>

        {/* 🔹 Category Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setShowAll(false); // reset read more when switching category
              }}
              className={`py-2 px-6 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
              style={
                activeCategory === cat
                  ? { backgroundColor: Colors.primary }
                  : {}
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 🔹 News Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          {visibleNews.length > 0 ? (
            visibleNews.map((item) => (
              <NewsCard
                key={item._id}
                _id={item._id}
                img={item.image}
                title={item.title}
                description={(item.summary || "").substring(0, 100) + "..."}
                link={item.link}
              />
            ))
          ) : (
            <p className="text-center text-gray-500 col-span-full">
              No news found.
            </p>
          )}
        </div>

        {/* 🔹 Read More / Read Less Button */}
        {news.length > 6 && (
          <div className="flex justify-center mb-8">
            <button
              onClick={() => setShowAll(!showAll)}
              className="text-white py-2 px-6 rounded-lg font-semibold hover:opacity-90 transition"
              style={{ backgroundColor: Colors.primary }}
            >
              {showAll ? "Read Less" : "Read More"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default WhyKenyaSection;
