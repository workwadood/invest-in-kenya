import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Colors } from "../../../utils/Data"; // make sure this exists
const API_URL = import.meta.env.VITE_API_URL;

const NewsDetail = () => {
  const { id } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(`${API_URL}/api/news/news/${id}`);
        if (!res.ok) throw new Error("Failed to fetch news");
        const data = await res.json();
        setNews(data);
      } catch (err) {
        console.error(err);
        setNews(null);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, [id]);

  // --- LOADING STATE ---
  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-900">
        <div className="text-xl font-mono" style={{ color: Colors.primary }}>
          <svg
            className="animate-spin h-8 w-8 mr-3 inline"
            viewBox="0 0 24 24"
            style={{ color: Colors.primary }}
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          FETCHING DATA...
        </div>
      </div>
    );

  // --- ERROR STATE ---
  if (!news)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-900">
        <div className="text-center bg-gray-800 p-10 rounded-lg shadow-2xl border border-red-500/50">
          <p className="text-3xl font-bold text-red-400 mb-2">
            404 ARTICLE NOT FOUND
          </p>
          <p className="text-lg text-gray-400">
            The requested news item could not be loaded or located.
          </p>
        </div>
      </div>
    );

  // --- NEWS CONTENT ---
  return (
    <div className="min-h-screen bg-gray-100 py-16 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden transform transition duration-500 hover:shadow-2xl hover:shadow-black/20">
        {/* IMAGE SECTION */}
        {news.image && (
          <div className="h-96 relative">
            <img
              src={news.image}
              alt={news.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]"></div>
          </div>
        )}

        <div className="p-8 lg:p-12 space-y-8">
          {/* META INFO */}
          <div
            className="flex justify-between items-center text-sm font-semibold tracking-wider uppercase text-white p-3 rounded-lg shadow-md"
            style={{ background: Colors.primary }}
          >
            <span>
              Source: <span className="ml-1">{news.source || "Editorial"}</span>
            </span>
            <span>
              {news.createdAt
                ? new Date(news.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "2-digit",
                  })
                : "N/A"}
            </span>
          </div>
          {/* TITLE */}
          <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-none">
            {news.title}
          </h1>
          {/* Separator */}
          <div
            className="w-16 h-1"
            style={{ backgroundColor: Colors.primary }}
          ></div>
          {/* FULL CONTENT */}

          <div
            className="text-xl font-serif text-gray-700 leading-9 space-y-6 article-content"
            dangerouslySetInnerHTML={{
              __html:
                news.content || // <--- Renders the full HTML content first
                news.summary ||
                `<p class='text-2xl italic text-gray-500 pt-6'>The full narrative is currently being prepared for print.</p>`,
            }}
          />
          {/* ORIGINAL LINK */}
          {news.link && (
            <div className="pt-8 flex justify-end">
              <a
                href={news.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center px-6 py-3 border-2 text-base font-bold rounded-full transition duration-300 ease-in-out shadow-lg hover:shadow-xl hover:scale-105"
                style={{ borderColor: Colors.primary, color: Colors.primary }}
              >
                <svg
                  className="w-5 h-5 mr-2 transform transition duration-300 group-hover:rotate-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  ></path>
                </svg>
                VIEW ORIGINAL STORY
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;
