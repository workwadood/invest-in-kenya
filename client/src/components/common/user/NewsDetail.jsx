import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Colors } from "../../../utils/Data";

const API_URL = import.meta.env.VITE_API_URL;

const NewsDetail = () => {
  const { id } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🔥 Enhanced cleanup function
  const cleanHtml = (html) => {
    if (!html) return "";
    
    let cleaned = html
      // Remove common promotional text
      .replace(/Share\s*Save/gi, "")
      .replace(/Read\s*More/gi, "")
      .replace(/Click\s*Here/gi, "")
      .replace(/\d+\s*(hours?|days?|minutes?)\s*ago/gi, "")
      .replace(/(BBC|CNN|Aljazeera|AL JAZEERA|CNN NEWS|Source:|By:)/gi, "")
      .replace(/Advertisement/gi, "")
      .replace(/Related\s*(Articles|Stories|Topics)/gi, "")
      .replace(/You\s*(may|might)\s*also\s*like/gi, "")
      .replace(/Recommended\s*for\s*you/gi, "")
      .replace(/Subscribe\s*to\s*our\s*newsletter/gi, "")
      .replace(/Follow\s*us\s*on/gi, "")
      .replace(/Copyright\s*.*/gi, "")
      .trim();
    
    // Remove empty HTML tags
    cleaned = cleaned.replace(/<([a-z]+)>\s*<\/\1>/gi, "");
    
    return cleaned;
  };

  // 🔥 Darken color utility function
  const darkenColor = (color, amount) => {
    // Convert hex to RGB
    let usePound = false;
    if (color[0] === "#") {
      color = color.slice(1);
      usePound = true;
    }

    const num = parseInt(color, 16);
    let r = (num >> 16) - Math.round(255 * amount);
    let g = ((num >> 8) & 0x00ff) - Math.round(255 * amount);
    let b = (num & 0x0000ff) - Math.round(255 * amount);

    r = Math.max(0, Math.min(255, r));
    g = Math.max(0, Math.min(255, g));
    b = Math.max(0, Math.min(255, b));

    return (
      (usePound ? "#" : "") +
      ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")
    );
  };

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

        setNews({
          ...data,
          content: cleanHtml(data.content),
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
            className="animate-spin h-12 w-12 mb-5 border-4 border-gray-300 border-t-transparent rounded-full"
            style={{ borderTopColor: Colors.primary }}
          />
          <span
            className="text-xl font-semibold"
            style={{ color: Colors.primary }}
          >
            Loading News...
          </span>
        </div>
      </div>
    );

  if (error) {
    const notFound = error === "NOT_FOUND";
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
        <div className="text-center p-10 bg-white rounded-2xl shadow-xl border-t-4 border-red-600 max-w-xl">
          <h1 className="text-6xl font-extrabold text-red-600 mb-4">😔</h1>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {notFound ? "Article Not Found" : "Something Went Wrong"}
          </h2>
          <p className="text-gray-500 text-lg mb-4">
            {notFound
              ? "This news article does not exist."
              : "Could not load the article. Try again."}
          </p>

          {!notFound && (
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Retry
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-6 md:px-12 md:py-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            {news.title}
          </h1>
          <div className="flex flex-col md:flex-row md:items-center text-gray-500 text-sm md:text-base space-y-2 md:space-y-0 md:space-x-6 mb-6">
            <span>
              {new Date(news.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span>Media Contact: {news.author.name}</span>
          </div>
        </div>

        {/* Image */}
        {news.image && (
          <div className="overflow-hidden">
            <img
              src={news.image}
              alt={news.title}
              className="w-full max-h-[500px] object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div className="px-6 py-8 md:px-12 md:py-10 space-y-6">
          <article className="prose max-w-none text-gray-800 leading-relaxed prose-a:text-blue-600 hover:prose-a:text-blue-800">
            <div dangerouslySetInnerHTML={{ __html: news.content }} />
          </article>

          {/* External Link */}
          {news.link && (
            <div className="mt-10 text-center">
              <a
                href={news.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-white rounded-xl shadow font-semibold transition-all duration-300"
                style={{
                  backgroundColor: Colors.primary,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = darkenColor(
                    Colors.primary,
                    0.1
                  ))
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = Colors.primary)
                }
              >
                Read Full Article
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;