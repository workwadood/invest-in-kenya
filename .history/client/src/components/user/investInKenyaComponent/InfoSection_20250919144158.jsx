import { useState } from "react";
import { Colors } from "../../../utils/Data";

const InfoSection = ({
  bgColor = "bg-blue-50",
  textColor = "text-gray-600",
  highlightColor = "text-blue-500",
}) => {
  const [expanded, setExpanded] = useState(false);

  const fullText = `Kenya is a land of limitless opportunities, where tradition meets progress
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
  of a vibrant culture that values innovation, resilience, and progress.`;

  const shortText = fullText.slice(0, 220) + "..."; // show only ~220 chars on mobile

  return (
    <section className={`${bgColor} py-12`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 text-justify">
        <p className={`text-lg md:text-xl leading-relaxed ${textColor}`}>
          <span className={`font-semibold ${highlightColor}`}>Kenya</span>{" "}
          {expanded ? fullText : shortText}
        </p>

        {/* Read More / Read Less button */}
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setExpanded(!expanded)}
            className={`bg-[${Colors.primary}] text-white py-2 px-6 rounded-lg font-semibold hover:opacity-90 transition-colors`}
          >
            {expanded ? "Read less" : "Read more"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;
