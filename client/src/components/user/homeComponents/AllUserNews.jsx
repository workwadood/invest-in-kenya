import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import NewsCard from "../../cards/user/NewsCard";
import { fetchAllNews } from "../../../redux/slices/newsSlice";
import { Colors } from "../../../utils/Data";

const AllUserNews = () => {
  const dispatch = useDispatch();
  const { allNews, loading, error } = useSelector((state) => state.news);
  const [articles, setArticles] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    dispatch(fetchAllNews());
  }, [dispatch]);

  useEffect(() => {
    const filtered = allNews.filter(
      (news) => news.status === "approved" && news.paymentStatus === "Paid"
    );
    setArticles(filtered);
  }, [allNews]);

  // Pagination logic
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = articles.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(articles.length / itemsPerPage);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 py-10">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">All User News</h2>

      {loading ? (
        <p className="text-center text-gray-600">Loading...</p>
      ) : error ? (
        <p className="text-center text-red-600">{error}</p>
      ) : currentItems.length === 0 ? (
        <p className="text-center text-gray-600">No approved & paid news found.</p>
      ) : (
        <>
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {currentItems.map((article, idx) => (
              <NewsCard
                key={article._id || idx}
                img={article.media?.url || article.image?.url || "/placeholder.jpg"}
                title={article.title}
                description={article.content || article.description || "No description available"}
                date={article.publishedAt || article.createdAt}
                idx={idx}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-10">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-4 py-2 text-sm rounded-lg border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-50"
              >
                Prev
              </button>

              <span className="text-sm font-medium text-gray-700">
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="px-4 py-2 text-sm rounded-lg border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AllUserNews;
