import React from "react";
import { useNavigate } from "react-router-dom";

const RightPanel = ({ content = [] }) => {
  const navigate = useNavigate();

  const handleClick = (id) => {
    navigate(`/news/${id}`);
  };

  return (
    <div className="md:ml-4 mt-4 md:mt-0 flex-grow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 auto-rows-max transition-all duration-300 ease-in-out">
      {content.length > 0 ? (
        content.map((item) => (
          <div
            key={item.id}
            onClick={() => handleClick(item.id)}
            className="bg-white rounded-2xl shadow-md overflow-hidden transform transition-all duration-300 ease-in-out hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1 cursor-pointer group"
          >
            <div className="overflow-hidden rounded-t-2xl">
              <img
                src={
                  item.image ||
                  "https://t4.ftcdn.net/jpg/07/91/22/59/240_F_791225927_caRPPH99D6D1iFonkCRmCGzkJPf36QDw.jpg"
                }
                alt={item.title}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://t4.ftcdn.net/jpg/07/91/22/59/240_F_791225927_caRPPH99D6D1iFonkCRmCGzkJPf36QDw.jpg";
                }}
              />
            </div>

            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                {item.description}
              </p>
              <p className="text-xs text-gray-400 font-medium">{item.time}</p>
            </div>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500 col-span-full py-16 text-sm sm:text-base">
          No content available for this selection.
        </p>
      )}
    </div>
  );
};

export default RightPanel;
