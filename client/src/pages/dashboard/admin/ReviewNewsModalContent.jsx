import React from "react";
import { Colors } from "../../../utils/Data";

const ReviewNewsModalContent = ({ news, onApprove, onReject }) => {
  if (!news) return null;

  return (
    <div className="space-y-6">
      {/* Title */}
      <h2 className="text-2xl font-bold text-gray-800">{news.title}</h2>

      {/* Meta Info */}
      <div className="flex flex-wrap gap-5 text-sm text-gray-700">
        <p>
          <span className="font-semibold text-gray-900">🗂 Category:</span>{" "}
          {news.category || "N/A"}
        </p>
        <p>
          <span className="font-semibold text-gray-900">👤 Submitted by:</span>{" "}
          {news.submittedBy || "Unknown"}
        </p>
      </div>

      {/* Description */}
      {news.description && (
        <div>
          <h4 className="font-semibold text-gray-900 mb-2">📝 Description</h4>
          <p className="text-gray-700 leading-relaxed">{news.description}</p>
        </div>
      )}

      {/* Media (images/videos) */}
      {news.media && news.media.length > 0 && (
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">📸 Media</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {news.media.map((item, i) =>
              item.type === "image" ? (
                <img
                  key={i}
                  src={item.src}
                  alt=""
                  className="rounded-xl w-full h-56 object-cover shadow-md"
                />
              ) : (
                <video
                  key={i}
                  controls
                  className="rounded-xl w-full h-56 shadow-md object-cover"
                >
                  <source src={item.src} type="video/mp4" />
                </video>
              )
            )}
          </div>
        </div>
      )}

      {/* Approve / Reject Buttons */}
      <div className="flex justify-end gap-3 pt-6">
        <button
          onClick={onReject}
          className="px-5 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition"
        >
          Reject
        </button>
        <button
          onClick={onApprove}
          className="px-5 py-2 text-white rounded-lg font-medium hover:opacity-90 transition"
          style={{ backgroundColor: Colors.primary }}
        >
          Approve
        </button>
      </div>
    </div>
  );
};

export default ReviewNewsModalContent;
