import React from "react";
import { useNavigate } from "react-router-dom";
import { Colors } from "../../../utils/Data";

const NewsCard = ({ title, description, image, id }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/news/${id}`)} // 👈 internal route navigation
      className="cursor-pointer group rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out
      bg-gray-50 border border-green-200 overflow-hidden"
    >
      <div className="relative overflow-hidden rounded-t-xl h-48 md:h-56">
        <img
          src={
            image ||
            "https://t4.ftcdn.net/jpg/07/91/22/59/240_F_791225927_caRPPH99D6D1iFonkCRmCGzkJPf36QDw.jpg"
          }
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-in-out"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://t4.ftcdn.net/jpg/07/91/22/59/240_F_791225927_caRPPH99D6D1iFonkCRmCGzkJPf36QDw.jpg";
          }}
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default NewsCard;
