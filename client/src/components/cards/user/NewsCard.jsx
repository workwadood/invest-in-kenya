import React from "react";
import { useNavigate } from "react-router-dom";

const NewsCard = ({ img, title, description, date, idx }) => {
  const navigate = useNavigate();

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:scale-105 transition-transform duration-300 bg-white">
      <img
        src={img || "https://t4.ftcdn.net/jpg/07/91/22/59/240_F_791225927_caRPPH99D6D1iFonkCRmCGzkJPf36QDw.jpg"}
        alt={title}
        className="w-full h-48 object-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://t4.ftcdn.net/jpg/07/91/22/59/240_F_791225927_caRPPH99D6D1iFonkCRmCGzkJPf36QDw.jpg";
        }}
      />

      <div className="p-5">
        <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        <div className="flex justify-between items-center border-t border-gray-200 pt-3 text-xs text-gray-500">
          <span>{date}</span>
          <button
            onClick={() => window.open(idx, "_blank")} // open in new tab
            className="inline-flex items-center text-sm font-semibold text-gray-900 focus:outline-none"
          >
            Read more
            <svg
              className="ml-1 w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
