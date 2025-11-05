import React, { useState, useEffect, useCallback } from "react";
import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";
import { Colors, kenyaRegions } from "../../../utils/Data";
const API_URL = import.meta.env.VITE_API_URL;

const MainSection = () => {
  const [activeTab, setActiveTab] = useState("counties");
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [selectedCounty, setSelectedCounty] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All"); // add category filter
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);

  // 📰 Fetch Kenya News - now depends on filters
  const fetchNews = useCallback(async () => {
    const params = new URLSearchParams();
    if (selectedRegion) params.append("regions", selectedRegion.toLowerCase()); // send lowercase key
    if (selectedCounty) params.append("subregion", selectedCounty);
    if (activeCategory && activeCategory !== "All")
      params.append("category", activeCategory.toLowerCase());

    const url = `${API_URL}/api/news/kenya-news?${params.toString()}`;

    try {
      setLoading(true);
      console.log("Fetching news from URL:", url);

      const res = await fetch(url);
      const data = await res.json();

      if (data?.articles?.length > 0) {
        const formatted = data.articles.map((item, index) => ({
          id: item._id || index,
          title: item.title || "Untitled News",
          description: item.summary || "No description available.",
          image: item.image || "https://t4.ftcdn.net/jpg/07/91/22/59/240_F_791225927_caRPPH99D6D1iFonkCRmCGzkJPf36QDw.jpg",
          link: item.link || "#",  // <--- add this line
          region: item.regions || selectedRegion || "National",
          county: item.subregion || selectedCounty || "Kenya",
          category: item.category || "general",
          time: item.publishedAt ? new Date(item.publishedAt).toLocaleString() : "Unknown date",
          source: item.source || "Unknown Source",
        }));
        

        setNewsData(formatted);
      } else setNewsData([]);
    } catch (error) {
      console.error("Error fetching news:", error);
      setNewsData([]);
    } finally {
      setLoading(false);
    }
  }, [selectedRegion, selectedCounty, activeCategory]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  return (
    <div className="max-w-7xl mx-auto px-6 pt-16 sm:px-6 md:px-8 lg:px-1 py-3 flex-col items-center mb-16">
      {/* Header Tabs - optional */}
      {/* <Header activeTab={activeTab} setActiveTab={setActiveTab} /> */}

      <div className="flex flex-col md:flex-row w-full max-w-7xl mt-4 md:gap-x-6">
        <LeftPanel
          selectedRegion={selectedRegion}
          setSelectedRegion={setSelectedRegion}
          selectedCounty={selectedCounty}
          setSelectedCounty={setSelectedCounty}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        {loading ? (
          <div className="flex-1 flex justify-center items-center text-gray-500 text-sm">
            Loading latest Kenya news...
          </div>
        ) : (
          <RightPanel content={newsData} />
        )}
      </div>
    </div>
  );
};

export default MainSection;
