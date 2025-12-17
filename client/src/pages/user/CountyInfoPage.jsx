import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CountyHero from "../../components/user/county/CountyHero";
import CountySectionList from "../../components/user/county/CountySectionList";
import CountyLayout from "../../components/user/county/CountyLayout";
import { RegionsCardData } from "../../utils/Data";

const API_URL = import.meta.env.VITE_API_URL; // ✅ Add this

const CountyInfoPage = () => {
  const { regionId, countyName: encodedCountyName } = useParams();
  const countyName = decodeURIComponent(encodedCountyName);

  const [countyNews, setCountyNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // ✅ Add error state

  // Find region & county
  const region = RegionsCardData.find((r) => r.id === regionId);
  if (!region)
    return <div className="p-8 text-center text-red-600">Region not found</div>;

  const county = region.counties.find(
    (c) => c.name.toLowerCase() === countyName.toLowerCase()
  );
  if (!county)
    return <div className="p-8 text-center text-red-600">County not found</div>;

  // Fetch county news
  useEffect(() => {
    const fetchCountyNews = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // ✅ Use the correct API URL
        const url = `${API_URL}/api/news/county/${countyName}`;
        console.log("📡 Fetching from:", url);
        
        const res = await fetch(url);
        
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        
        const data = await res.json();
        console.log("✅ API response:", data);

        // Handle array response (your backend returns array directly)
        if (Array.isArray(data)) {
          setCountyNews(data);
        } else if (data?.articles && Array.isArray(data.articles)) {
          setCountyNews(data.articles);
        } else {
          setCountyNews([]);
        }
      } catch (err) {
        console.error("❌ Error fetching county news:", err);
        setError(err.message);
        setCountyNews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCountyNews();
  }, [countyName]);

  // ✅ Merge news into sections
  const updatedSections = county.sections?.map((section) => {
    if (section.title === "Latest News & Updates") {
      return {
        ...section,
        items: countyNews.map((news) => ({
          category: news.category || "News",
          title: news.title,
          description: news.summary || news.content?.substring(0, 150) + "...",
          image: news.image || "https://placehold.co/400x250?text=No+Image",
          link: news.link,
          source: news.source,
          publishedAt: news.publishedAt,
        })),
      };
    }
    return section;
  }) || [];

  return (
    <CountyLayout>
      <CountyHero county={county} />
      
      {/* ✅ Pass updated sections with news merged in */}
      <CountySectionList 
        sections={updatedSections}
        loading={loading}
        error={error}
        countyName={county.name}
      />
    </CountyLayout>
  );
};

export default CountyInfoPage;