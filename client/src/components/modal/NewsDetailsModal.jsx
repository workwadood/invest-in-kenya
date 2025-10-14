
import React from "react";
import { XMarkIcon } from "@heroicons/react/24/solid";

const NewsDetailsModal = ({ isOpen, onClose, news }) => {
  if (!isOpen || !news) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 relative animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>

        <h2 className="text-2xl font-bold text-gray-800 mb-4">{news.title}</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
            {news.category}
          </span>
          <span className="px-3 py-1 bg-blue-100 rounded-full text-sm font-medium text-blue-700">
            {news.status}
          </span>
          <span className="text-sm text-gray-500">{news.date}</span>
        </div>

        <p className="text-gray-700 mb-3">
          <span className="font-semibold">Author:</span> {news.author}
        </p>

        <p className="text-gray-600 leading-relaxed">
          {news.description ||
            "No detailed description available for this article."}
        </p>
      </div>
    </div>
  );
};

export default NewsDetailsModal;
