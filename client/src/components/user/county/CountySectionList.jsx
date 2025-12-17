import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { Colors } from "../../../utils/Data";
import { useNavigate } from "react-router-dom";

const CountySectionList = ({ sections, loading, error, countyName }) => {
  const navigate = useNavigate();

  if (!sections || sections.length === 0) {
    return <p className="text-gray-600">No detailed info available yet.</p>;
  }

  return (
    <div className="py-12">
      {sections.map((section, idx) => (
        <div key={idx} className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900 tracking-tight">
            {section.title}
          </h2>

          {/* ✅ Latest News Section */}
          {section.title === "Latest News & Updates" ? (
            <>
              {loading ? (
                <div className="flex justify-center items-center py-16">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                  <p className="ml-4 text-gray-600">
                    Loading news for {countyName}...
                  </p>
                </div>
              ) : error ? (
                <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
                  <p className="text-red-800 font-semibold">
                    Failed to load news
                  </p>
                  <p className="text-red-600 text-sm mt-1">{error}</p>
                </div>
              ) : section.items.length === 0 ? (
                <div className="bg-gray-50 border-l-4 border-black-400 p-8 rounded-lg text-center">
                  <p className="text-gray-700 text-lg mb-2">
                    No news available for {countyName} at the moment
                  </p>
                  <p className="text-gray-600 text-sm">
                    Check back later for updates!
                  </p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {section.items.map((item, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        if (item._id) {
                          navigate(`/news/${item._id}`);
                        } else if (item.link) {
                          window.open(item.link, "_blank");
                        }
                      }}
                      
                      className="bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02] cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-48 object-cover"
                        onError={(e) => {
                          e.target.src =
                            "https://placehold.co/400x250?text=No+Image";
                        }}
                      />

                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase text-gray-700 bg-gray-200 rounded-full">
                            {item.category}
                          </span>

                          {item.publishedAt && (
                            <span className="text-xs text-gray-500">
                              {new Date(item.publishedAt).toLocaleDateString(
                                "en-US",
                                {
                                  month: "short",
                                  day: "numeric",
                                }
                              )}
                            </span>
                          )}
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                          {item.title}
                        </h3>

                        <p className="text-base text-gray-600 line-clamp-3">
                          {item.description}
                        </p>

                        <div
                          className="mt-4 flex items-center text-sm font-semibold"
                          style={{ color: Colors.primary }}
                        >
                          <span>Read more</span>
                          <FaArrowRight className="ml-2 text-sm" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            /* ✅ Other Sections */
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {section.items.map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="inline-block px-3 py-1 mb-3 text-xs font-semibold uppercase text-gray-700 bg-gray-200 rounded-full">
                      {item.category}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-base text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CountySectionList;
