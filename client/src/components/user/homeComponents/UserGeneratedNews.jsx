import React from "react";
import { GeneratednewsItems } from "../../../utils/Data";
import NewsCard from "../../cards/user/NewsCard"; // <-- reuse existing component

const UserGeneratedNews = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 mb-10">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
          User-Generated News
        </h2>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {GeneratednewsItems.map((item, index) => (
            <NewsCard
              key={index}
              img={item.image}
              title={item.title}
              description={item.description}
              date={item.date}
              idx={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserGeneratedNews;
