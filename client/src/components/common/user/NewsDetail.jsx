import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Colors } from "../../../utils/Data";

const API_URL = import.meta.env.VITE_API_URL;

const NewsDetail = () => {
  const { id } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`${API_URL}/api/news/news/${id}`, {
          credentials: "include",
        });

        if (!res.ok) {
          if (res.status === 404) throw new Error("NOT_FOUND");
          throw new Error("FETCH_FAILED");
        }

        const data = await res.json();

        // Clean article HTML lightly
        let cleaned = data.content
          .replace(/ShareSave/gi, "")
          .replace(/\d+\s*(hours?|days?|minutes?)\s*ago/gi, "")
          .replace(/(BBC|CNN|Aljazeera)/gi, "")
          .trim();

        setNews({
          ...data,
          content: cleaned,
          author: {
            name: data.author?.name || "Editorial Team",
            location: data.author?.location || "",
          },
        });
      } catch (err) {
        console.error(err);
        setError(err.message);
        setNews(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchNews();
  }, [id]);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="flex flex-col items-center">
          <div
            className="animate-spin h-10 w-10 mb-4 border-4 rounded-full border-t-transparent"
            style={{ borderColor: Colors.primary }}
          />
          <span
            className="text-lg font-semibold text-gray-700"
            style={{ color: Colors.primary }}
          >
            Loading News Story...
          </span>
        </div>
      </div>
    );

  if (error) {
    const notFound = error === "NOT_FOUND";
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
        <div className="text-center p-10 bg-white rounded-xl shadow-xl border-t-4 border-red-600 max-w-xl">
          <p className="text-5xl font-extrabold text-red-600 mb-4">Oops! 📰</p>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {notFound ? "Article Not Found" : "Something Went Wrong"}
          </h2>
          <p className="text-gray-500 text-lg">
            {notFound
              ? "The news item you requested doesn't exist."
              : "We couldn't load the article. Please try again later."}
          </p>
          {!notFound && (
            <button
              onClick={() => window.location.reload()}
              className="mt-6 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Retry
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden ring-1 ring-gray-100">
        <div className="p-8 lg:p-16 space-y-10">
          {/* Category Badge */}
          <span
            className="inline-block text-sm font-extrabold uppercase px-4 py-1.5 rounded-full text-white shadow-md"
            style={{ backgroundColor: Colors.primary }}
          >
            {news.category || "General News"}
          </span>

          {/* Title */}
          <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
            {news.title}
          </h1>

          {/* Author + Date */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-center text-gray-600 py-4 border-t border-b border-gray-100">
            <span className="text-lg">
              By: {news.author.name}
              {news.author.location && `, ${news.author.location}`}
            </span>
            <span className="text-lg mt-2 md:mt-0">
              Published: {new Date(news.createdAt).toLocaleDateString()}
            </span>
          </div>

          {/* Summary/Quote */}
          {news.summary && (
            <blockquote className="border-l-4 pl-8 py-6 border-gray-300 bg-gray-50 rounded-xl shadow-inner my-8">
              <p className="text-2xl text-gray-700 font-serif italic leading-relaxed">
                "{news.summary}"
              </p>
            </blockquote>
          )}

          {/* Article Content */}
          <article
            className="prose prose-xl max-w-none text-gray-800 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: news.content }}
          />

          {/* External Link Button */}
          {news.link && (
            <div className="mt-10 text-center">
              <a
                href={news.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 rounded-lg shadow-md font-semibold text-white hover:opacity-90 transition"
                style={{ backgroundColor: Colors.primary }}
              >
                Read Original Article
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;
