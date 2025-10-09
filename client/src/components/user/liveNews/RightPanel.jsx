import React from "react";

const RightPanel = ({ content }) => {
  return (
    <div className="md:ml-4 mt-4 md:mt-0 flex-grow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10 auto-rows-max">
      {content.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-xl shadow-md overflow-hidden transform transition-transform duration-200 hover:scale-[1.03] cursor-pointer p-4"
        >
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-44 object-cover rounded-lg mb-4"
          />
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {item.title}
            </h3>
            <p className="text-sm text-gray-600 mb-3">{item.description}</p>
            <p className="text-xs text-gray-400 font-medium">{item.time}</p>
          </div>
        </div>
      ))}
      {content.length === 0 && (
        <p className="text-center text-gray-500 col-span-full py-10">
          No content available for this selection.
        </p>
      )}
    </div>
  );
};

export default RightPanel;
