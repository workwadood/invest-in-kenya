import React from "react";
import { FiBriefcase, FiBookOpen, FiCpu, FiMapPin, FiTrendingUp, FiHeart } from "react-icons/fi"; // react-icons import

const FocusArea = () => {
  const areas = [
    {
      icon: <FiBriefcase className="h-10 w-10 text-blue-500 mb-4" />,
      title: "Business",
      description:
        "Navigate Kenya’s vibrant commercial sector with insights into startups, SMEs, and established enterprises.",
    },
    {
      icon: <FiBookOpen className="h-10 w-10 text-blue-500 mb-4" />,
      title: "Education",
      description:
        "Explore investment in Kenya’s burgeoning education sector, from e-learning platforms to vocational training.",
    },
    {
      icon: <FiCpu className="h-10 w-10 text-blue-500 mb-4" />,
      title: "Industry",
      description:
        "Discover opportunities in manufacturing, technology, infrastructure, and other key industrial segments.",
    },
    {
      icon: <FiMapPin className="h-10 w-10 text-blue-500 mb-4" />,
      title: "Tourism",
      description:
        "Invest in Kenya’s world-renowned tourism industry, from eco-lodges to hospitality ventures.",
    },
    {
      icon: <FiTrendingUp className="h-10 w-10 text-blue-500 mb-4" />,
      title: "News",
      description:
        "Stay informed with the latest economic news, market trends, and expert analysis affecting Kenya.",
    },
    {
      icon: <FiHeart className="h-10 w-10 text-blue-500 mb-4" />,
      title: "Health",
      description:
        "Leverage our network to form strategic alliances and collaborate on high-impact projects across Kenya.",
    },
  ];

  const handleExploreClick = (area) => {
    alert(`You clicked Explore for ${area.title}!`);
  };

  return (
    <div className="bg-gray-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">Our Focus Area</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center transition-transform transform hover:scale-105 duration-300"
            >
              {area.icon}
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {area.title}
              </h3>
              <p className="text-gray-600 mb-4">{area.description}</p>
              <button
                className="px-6 py-2 border border-blue-500 text-blue-500 rounded-full font-medium hover:bg-blue-500 hover:text-white transition-colors duration-300"
                onClick={() => handleExploreClick(area)}
              >
                Explore
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FocusArea;
