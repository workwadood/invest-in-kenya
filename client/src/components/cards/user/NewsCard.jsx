import React from "react";
import { FiArrowRight } from "react-icons/fi";
import { Colors } from "../../../utils/Data";
import { useNavigate } from "react-router-dom";

const NewsCard = ({ _id, img, title, description, link }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (_id) navigate(`/news/${_id}`);
    else if (link) window.open(link, "_blank");
  };

  return (
    <div
      className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:scale-105 transition-transform duration-300 bg-white cursor-pointer"
      onClick={handleClick}
    >
      <img
        src={
          img ||
          "https://t4.ftcdn.net/jpg/07/91/22/59/240_F_791225927_caRPPH99D6D1iFonkCRmCGzkJPf36QDw.jpg"
        }
        alt={title}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">
        <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>

        <div className="flex justify-between items-center border-t border-gray-200 pt-3">
          <span
            className="inline-flex items-center text-sm font-semibold transition-colors duration-200"
            style={{ color: "#111" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = Colors.primary)}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#111")}
          >
            Read more
            <FiArrowRight className="ml-1 w-4 h-4" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
