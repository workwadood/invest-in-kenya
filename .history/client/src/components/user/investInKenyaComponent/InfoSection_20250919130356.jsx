import React from "react";

const InfoSection = ({
  bgColor = "bg-gray-800",
  textColor = "text-gray-300",
  highlightColor = "text-blue-400",
}) => {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <div className={`${bgColor} p-8 md:p-12 rounded-lg shadow-lg`}>
          <p className={`text-lg md:text-xl leading-relaxed ${textColor}`}>
            <span className={`font-semibold text-2xl md:text-3xl mr-2 ${highlightColor}`}>
              Kenya
            </span>
            is a land of limitless opportunities, where tradition meets progress
            and potential thrives across every sector. From its rapidly growing
            business landscape and innovative start-ups to a strong agricultural
            backbone that feeds both the nation and international markets, Kenya
            is emerging as a hub for sustainable growth. The country's expanding
            healthcare and education systems continue to empower its people, while
            tourism flourishes through breathtaking landscapes, world-renowned
            wildlife, and a rich cultural heritage that captivates millions of
            visitors each year. With a dynamic workforce, strategic location, and
            an environment that welcomes investment, Kenya offers unmatched
            prospects for those seeking to grow in fields such as trade,
            agriculture, healthcare, education, and tourism. Investing in Kenya
            means not only tapping into a thriving economy but also becoming part
            of a vibrant culture that values innovation, resilience, and progress.
          </p>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;