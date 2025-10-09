import React from "react";

const OpportunitySection = ({ title, description, imageUrl }) => {
  return (
    <div className="mb-12">
      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
        {title}
      </h3>
      <p className="text-sm text-gray-700 leading-relaxed mb-4">
        {description}
      </p>
      <img
        src={imageUrl}
        alt={title}
        className="w-full max-h-100 object-cover rounded-lg shadow-md"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src =
            "https://placehold.co/800x400/d0f0c0/000000?text=Image+Not+Found";
        }}
      />
    </div>
  );
};

export default OpportunitySection;
