import React from "react";
import { XMarkIcon } from "@heroicons/react/24/solid";

const NewsDetailsModal = ({ isOpen, onClose, news }) => {
  if (!isOpen || !news) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 relative animate-fadeIn overflow-y-auto max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{news.title}</h2>

        {/* Meta Info */}
        <div className="flex flex-wrap gap-2 mb-4 items-center">
          {news.category && (
            <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
              {news.category}
            </span>
          )}
          {news.status && (
            <span className="px-3 py-1 bg-blue-100 rounded-full text-sm font-medium text-blue-700">
              {news.status}
            </span>
          )}
          {news.date && (
            <span className="text-sm text-gray-500">{news.date}</span>
          )}
        </div>

        {/* Featured Image */}
        {news.image && news.image.url ? (
          <img
            src={news.image.url} // directly use the Cloudinary URL from MongoDB
            className="w-full h-56 object-cover rounded-lg mb-4"
          />
        ) : (
          <div className="w-full h-56 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-400">
            No image available
          </div>
        )}

        {/* Description */}
        <p className="text-gray-600 leading-relaxed">
          {news.content ||
            "No detailed description available for this article."}
        </p>
      </div>
    </div>
  );
};

export default NewsDetailsModal;
