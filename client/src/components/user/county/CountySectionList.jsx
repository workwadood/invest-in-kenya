import React from "react";

const CountySectionList = ({ sections }) => {
  if (!sections || sections.length === 0) {
    return <p className="text-gray-600">No detailed info available yet.</p>;
  }

  return (
    <div className="py-12"> {/* Added padding for overall section spacing */}
      {sections.map((section, idx) => (
        <div key={idx} className="mb-16"> {/* Increased bottom margin for better separation */}
          {/* Section Title */}
          <h2 className="text-3xl font-bold mb-8 text-gray-900 tracking-tight">
            {section.title}
          </h2>
          
          {/* Grid Container for Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {section.items.map((item, i) => (
              <div
                key={i}
                // Card styling: subtle rounded corners, clean shadow, and an interactive hover effect
                className="bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  // Set image height and ensure it covers the space without distortion
                  className="w-full h-48 object-cover" 
                />
                
                {/* Content Area */}
                <div className="p-6">
                  {/* Category Pill/Tag */}
                  <div className="inline-block px-3 py-1 mb-3 text-xs font-semibold uppercase text-gray-700 bg-gray-200 rounded-full">
                    {item.category}
                  </div>
                  
                  {/* Item Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2 leading-snug">
                    {item.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-base text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CountySectionList;