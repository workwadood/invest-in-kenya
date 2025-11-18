import React, { useEffect, useState } from "react";
import axios from "axios";

const CountyNewsSection = ({ county }) => {
  const [news, setNews] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/api/news/county/${county}`);
        setNews(data);
      } catch (err) {
        console.error("Failed to load county news:", err);
      }
    };
    if (county) fetchNews();
  }, [county]);

  return (
    <section className="py-10">
      <h2 className="text-2xl font-semibold mb-6">
        Latest News & Updates — {county}
      </h2>

      {news.length === 0 ? (
        <p className="text-gray-500">No recent news for {county}.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white rounded-xl shadow hover:shadow-lg transition"
            >
              <img
                src={item.image}
                alt={item.title}
                className="rounded-t-xl h-44 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3">
                  {item.summary || "Read full article..."}
                </p>
                <p className="text-xs text-gray-400 mt-2">
                  Source: {item.source}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
};

export default CountyNewsSection;
