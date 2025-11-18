import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CountyHero from "../../components/user/county/CountyHero";
import CountySectionList from "../../components/user/county/CountySectionList";
import CountyLayout from "../../components/user/county/CountyLayout";
import { RegionsCardData } from "../../utils/Data";

const CountyInfoPage = () => {
  const { regionId, countyName: encodedCountyName } = useParams();
  const countyName = decodeURIComponent(encodedCountyName);

  const [countyNews, setCountyNews] = useState([]);
  const [loading, setLoading] = useState(true);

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
        const res = await fetch(`/api/news/county/${countyName}`);
        const data = await res.json();
        console.log("API response:", data);

        // Handle array or object with articles
        if (Array.isArray(data)) {
          setCountyNews(data);
        } else if (data?.articles && Array.isArray(data.articles)) {
          setCountyNews(data.articles);
        } else {
          setCountyNews([]);
        }
      } catch (err) {
        console.error("Error fetching county news:", err);
        setCountyNews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCountyNews();
  }, [countyName]);

  return (
    <CountyLayout>
      <CountyHero county={county} />
      <CountySectionList sections={county.sections} />

      {/* Latest News & Updates */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-semibold mb-6">
          {county.name} - Latest News
        </h2>

        {loading ? (
          <p>Loading news...</p>
        ) : countyNews.length === 0 ? (
          <p>No news found for this county. Showing general Kenya news instead.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {countyNews.map((news, index) => (
              <a
                key={news._id || index}
                href={news.link || "#"}
                target="_blank"
                rel="noreferrer"
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition block"
              >
                <img
                  src={news.image || "https://placehold.co/400x250?text=No+Image"}
                  alt={news.title || "Untitled News"}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-bold mb-2">{news.title || "Untitled"}</h3>
                  <p className="text-gray-700 text-sm line-clamp-3">
                    {news.summary || "No description available."}
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </CountyLayout>
  );
};

export default CountyInfoPage;
