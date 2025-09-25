import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { newsItems, Colors, regions } from "../../../utils/Data";
import NewsCard from "../../common/cards/NewsCard";

const LatestNewsSection = () => {
  const [selectedRegion, setSelectedRegion] = useState("All Regions");
  const [visibleNews, setVisibleNews] = useState(newsItems);

  // Filter news by selected region
  useEffect(() => {
    const handleResize = () => {
      const navigate = useNavigate(); // ✅ define navigate here
      let filtered = selectedRegion === "All Regions" 
        ? newsItems 
        : newsItems.filter(item => item.region === selectedRegion);

      if (window.innerWidth < 768) filtered = filtered.slice(0, 3);

      setVisibleNews(filtered);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [selectedRegion]);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 mb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Latest News</h2>
        <div className="flex items-center space-x-4">
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="border border-gray-300 rounded px-3 py-1 text-gray-600 text-sm cursor-pointer focus:ring-2 focus:ring-blue-400 focus:outline-none"
          >
            {regions.map((region, idx) => (
              <option key={idx} value={region}>
                {region}
              </option>
            ))}
          </select>
          <button
            style={{ backgroundColor: Colors.primary }}
            className="text-white text-sm font-semibold px-4 py-2 rounded focus:outline-none focus:ring-2"
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#377fc0")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = Colors.primary)}
            onClick={() => {
              const regionParam = selectedRegion === "All Regions" ? "" : `?region=${selectedRegion}`;
              navigate(`/live-news${regionParam}`);
            }}
          >
            View All News
          </button>
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {visibleNews.map((item, idx) => (
          <NewsCard key={idx} {...item} idx={idx} />
        ))}
      </div>
    </div>
  );
};

export default LatestNewsSection;
