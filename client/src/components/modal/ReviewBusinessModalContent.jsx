import React from "react";
import { Colors } from "../../utils/Data"; // Assuming Colors.primary is defined

const ReviewBusinessModalContent = ({ promo, onApprove, onReject }) => {
  if (!promo) return null;

  return (
    <div className="p-2 sm:p-6 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar bg-white rounded-lg">
      
      {/* 🚀 Header Section: Title & Business Name (Aesthetic Update) */}
      <div className="border-b pb-4 border-gray-100">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 break-words mb-1">
          {promo.title || "Untitled Promotion"}
        </h3>
        <p className="text-sm sm:text-base text-gray-600 flex items-center">
          <span className="mr-2 text-xl">🏢</span>
          <span className="font-medium">{promo.businessName || "N/A"}</span>
        </p>
      </div>

      {/* 📋 Details Grid (Efficient Layout) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
        
        {/* Investment Amount */}
        <div className="flex flex-col">
          <span className="text-xs font-semibold uppercase text-gray-500 mb-1">💰 Investment Ask</span>
          <p className="text-sm sm:text-base text-gray-800 font-medium">
            {promo.investmentAmount || "Not specified"}
          </p>
        </div>

        {/* Category */}
        <div className="flex flex-col">
          <span className="text-xs font-semibold uppercase text-gray-500 mb-1">🏷️ Category</span>
          <p className="text-sm sm:text-base text-gray-800 font-medium">
            {promo.category || "N/A"}
          </p>
        </div>
        
        {/* Author */}
        {promo.author && (
          <div className="flex flex-col">
            <span className="text-xs font-semibold uppercase text-gray-500 mb-1">👤 Posted by</span>
            <p className="text-sm sm:text-base text-gray-800 font-medium">
              {promo.author.name || promo.author.email || "Unknown User"}
            </p>
          </div>
        )}

        {/* Validity Dates */}
        <div className="flex flex-col">
          <span className="text-xs font-semibold uppercase text-gray-500 mb-1">📅 Validity Period</span>
          <p className="text-sm sm:text-base text-gray-800 font-medium">
            {promo.validFrom
              ? new Date(promo.validFrom).toLocaleDateString()
              : "N/A"}
            <span className="mx-2 text-gray-400 font-normal">→</span>
            {promo.validTo ? new Date(promo.validTo).toLocaleDateString() : "N/A"}
          </p>
        </div>

      </div>

      {/* 🖼️ Image Section */}
      <div className="pt-4 border-t border-gray-100">
        {promo.image && promo.image.url ? (
          <img
            src={promo.image.url}
            alt="promotion media"
            className="rounded-xl w-full max-h-80 object-cover shadow-lg hover:shadow-xl transition-shadow duration-300"
          />
        ) : (
          <div className="bg-gray-50 p-6 rounded-xl text-gray-500 italic text-center border border-dashed border-gray-300">
            No image uploaded for this promotion.
          </div>
        )}
      </div>

      {/* 📝 Description / Content Section */}
      <div className="pt-4 border-t border-gray-100">
        <h4 className="text-lg font-semibold text-gray-800 mb-2">Description / Content</h4>
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed break-words bg-gray-50 p-4 rounded-lg">
          {promo.content || "No details provided."}
        </p>
      </div>

      {/* ⚙️ Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4 pt-6 border-t border-gray-200">
        <button
          onClick={onReject}
          className="w-full sm:w-auto px-6 py-2.5 text-sm md:text-base bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
        >
          Reject
        </button>
        <button
          onClick={onApprove}
          className="w-full sm:w-auto px-6 py-2.5 text-sm md:text-base text-white rounded-xl font-semibold transition duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-opacity-50"
          style={{ backgroundColor: Colors.primary, borderColor: Colors.primary, boxShadow: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1), 0 0 0 2px ${Colors.primary}40` }} // Custom shadow for primary color
        >
         Approve
        </button>
      </div>
    </div>
  );
};

export default ReviewBusinessModalContent;