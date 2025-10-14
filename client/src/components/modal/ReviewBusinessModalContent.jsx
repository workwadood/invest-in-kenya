import React from "react";
import { Colors } from "../../utils/Data";

const ReviewBusinessModalContent = ({ promo, onApprove, onReject }) => {
  if (!promo) return null;

  return (
    <div className="p-3 sm:p-5 space-y-4 max-h-[80vh] overflow-y-auto custom-scrollbar">
      {/* Title */}
      <h3 className="text-base sm:text-xl font-semibold text-gray-800 text-center sm:text-left break-words overflow-wrap-anywhere">
        {promo.title}
      </h3>

      {/* Company Info */}
      <p className="text-xs sm:text-sm text-gray-600 break-words">
        <span className="font-semibold text-gray-800">🏢 Company:</span>{" "}
        {promo.company || "N/A"}
      </p>

      {/* Validity Dates */}
      <div className="flex flex-wrap items-center text-xs sm:text-sm text-gray-600">
        <span className="font-semibold text-gray-800">📅 Valid From:</span>
        <span className="ml-1">{promo.validFrom || "N/A"}</span>
        <span className="mx-2 text-gray-400">→</span>
        <span className="font-semibold text-gray-800">Valid To:</span>
        <span className="ml-1">{promo.validTo || "N/A"}</span>
      </div>

      {/* Details */}
      <p className="text-sm sm:text-base text-gray-700 leading-relaxed break-words">
        {promo.details || "No additional details provided."}
      </p>

      {/* Media Section */}
      {promo.media && promo.media.length > 0 ? (
        <div className="space-y-3">
          {promo.media.map((item, i) =>
            item.type === "image" ? (
              <img
                key={i}
                src={item.src}
                alt="promotion media"
                className="rounded-xl w-full max-h-52 sm:max-h-64 object-cover shadow-md"
              />
            ) : (
              <video
                key={i}
                controls
                className="rounded-xl w-full max-h-52 sm:max-h-64 object-cover shadow-md"
              >
                <source src={item.src} type="video/mp4" />
              </video>
            )
          )}
        </div>
      ) : (
        <p className="text-gray-500 italic text-center">
          No media uploaded for this promotion.
        </p>
      )}

      {/* Investment Ask */}
      <p className="text-sm sm:text-base text-gray-800 font-semibold mt-3 sm:mt-4">
        💰 Investment Ask:{" "}
        <span className="text-gray-700 font-medium">
          {promo.investmentAsk || "Not specified"}
        </span>
      </p>

      {/* Approve / Reject Buttons */}
      <div className="flex flex-col sm:flex-row justify-center sm:justify-end gap-2 sm:gap-4 pt-4 sm:pt-6">
        <button
          onClick={onReject}
          className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm md:text-base bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 active:scale-[0.97] transition-all"
        >
          Reject
        </button>
        <button
          onClick={onApprove}
          className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm md:text-base text-white rounded-lg font-medium hover:opacity-90 active:scale-[0.97] transition-all"
          style={{ backgroundColor: Colors.primary }}
        >
          Approve
        </button>
      </div>
    </div>
  );
};

export default ReviewBusinessModalContent;
