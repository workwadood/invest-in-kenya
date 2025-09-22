import React, { useState, useEffect } from 'react';
import { Colors } from "../../../utils/Data";

const InfoSection = ({
  bgColor = "bg-gray-800",
  textColor = "text-gray-300",
  highlightColor = "text-blue-400",
}) => {
  const fullText = `Kenya is a land of limitless opportunities, where tradition meets progress and potential thrives across every sector. From its rapidly growing business landscape and innovative start-ups to a strong agricultural backbone that feeds both the nation and international markets, Kenya is emerging as a hub for sustainable growth. The country's expanding healthcare and education systems continue to empower its people, while tourism flourishes through breathtaking landscapes, world-renowned wildlife, and a rich cultural heritage that captivates millions of visitors each year. With a dynamic workforce, strategic location, and an environment that welcomes investment, Kenya offers unmatched prospects for those seeking to grow in fields such as trade, agriculture, healthcare, education, and tourism. Investing in Kenya means not only tapping into a thriving economy but also becoming part of a vibrant culture that values innovation, resilience, and progress.`;

  const [showFullText, setShowFullText] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Set the number of words for the truncated text
  const truncatedWordCount = 50;
  const truncatedText = fullText.split(' ').slice(0, truncatedWordCount).join(' ') + '...';

  // Check screen size on mount and resize
  useEffect(() => {
    const handleResize = () => {
      // Check if the screen width is less than the large breakpoint (1024px)
      // which is where the "Read More" functionality is active.
      setIsMobile(window.innerWidth < 1024);
    };

    handleResize(); // Set initial state
    window.addEventListener('resize', handleResize);

    return () => window.
    removeEventListener('resize', handleResize);
  }, []);

  const handleToggleText = () => {
    setShowFullText(!showFullText);
  };

  return (
    <section className={`${bgColor} py-12`}>
      <div className="max-w-4xl mx-auto px-6 sm:px-8 py-3 text-justify">
        <p className={`text-lg md:text-xl leading-relaxed ${textColor}`}>
          {isMobile && !showFullText ? truncatedText : fullText}
        </p>
        
        {/* The "Read More" button is only shown on mobile/tablet and when the full text is not visible */}
        {isMobile && !showFullText && (
          <button 
            onClick={handleToggleText}
            className={`mt-4 text-blue-400 font-semibold hover:underline focus:outline-none`}
          >
            Read More
          </button>
        )}
      </div>
    </section>
  );
};

export default InfoSection;