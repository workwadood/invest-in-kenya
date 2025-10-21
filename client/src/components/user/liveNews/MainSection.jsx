// MainSection.jsx (Code 3) - REPLACEMENT

import React, { useState, useEffect, useCallback } from "react"; // Added useCallback
import Header from "./HeaderSection";
import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";
import { Colors, kenyaRegions } from "../../../utils/Data";

// NOTE: Removing detectRegionAndCounty and client-side filtering logic

const MainSection = () => {
  const [activeTab, setActiveTab] = useState("counties");
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [selectedCounty, setSelectedCounty] = useState(null);
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);

  // 📰 Fetch Kenya News - Now depends on filters
  const fetchNews = useCallback(async () => {
    const params = new URLSearchParams();

    const categoryQuery =
      activeTab === "counties" ? null : activeTab.toLowerCase();
    if (categoryQuery) {
      params.append("category", categoryQuery);
    }

    if (selectedRegion) {
      params.append("region", selectedRegion);
    }
    if (selectedCounty) {
      params.append("county", selectedCounty);
    }

    const queryString = params.toString();
    const url = `http://localhost:5000/api/news/kenya-news${
      queryString ? `?${queryString}` : ""
    }`;

    try {
      setLoading(true);
      console.log("Fetching news from URL:", url);
      const res = await fetch(url);
      const data = await res.json();

      if (data?.articles?.length > 0) {
        const formatted = data.articles.map((item, index) => ({
          id: item.id || index,
          title: item.title || "Untitled News",
          description: item.description || "No description available.",
          image:
            item.image && item.image.trim() !== ""
              ? item.image
              : "https://t4.ftcdn.net/jpg/07/91/22/59/240_F_791225927_caRPPH99D6D1iFonkCRmCGzkJPf36QDw.jpg",
          region: item.region || selectedRegion || "National",
          county: item.county || selectedCounty || "Kenya",
          category: item.category || "general",
          time: item.publishedAt
            ? new Date(item.publishedAt).toLocaleString()
            : "Unknown date",
          source: item.source || "Unknown Source",
        }));
        

        setNewsData(formatted);
      } else {
        setNewsData([]);
      }
    } catch (error) {
      console.error("Error fetching news:", error);
      setNewsData([]);
    } finally {
      setLoading(false);
    }
  }, [activeTab, selectedRegion, selectedCounty]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 flex-col items-center mb-16">
      {/* Header Tabs */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Area */}
      <div className="flex flex-col md:flex-row w-full max-w-7xl mt-4 md:gap-x-6">
        <LeftPanel
          selectedRegion={selectedRegion}
          setSelectedRegion={setSelectedRegion}
          selectedCounty={selectedCounty}
          setSelectedCounty={setSelectedCounty}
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
