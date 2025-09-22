import React from "react";

const ReadyToExplore = () => {
  return (
    <div className="bg-blue-50 py-20 px-4">
      <div className="mmax-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-4">
          Ready to Explore Regions?
        </h2>
        <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
          Your adventure begins here. Plan your unforgettable journey or
          discover opportunities to make Kenya your home. We're here to guide
          you every step of the way.
        </p>
        <div className="mt-8">
          <button
            style={{ color: Colors.primary }}
            className="bg-transparent border border-gray-400 font-medium py-3 px-8 rounded-md hover:bg-gray-100 "
          >
            Feel free to contact us
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReadyToExplore;
