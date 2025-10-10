import { useState, useEffect } from "react";
import { Colors, KenyaInfo } from "../../../utils/Data";

const InfoSection = ({
  bgColor = "bg-gradient-to-b from-[#e6f3ea] to-[#cde8d5]",
  textColor = "text-gray-600",
}) => {
  const [expanded, setExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const fullText = KenyaInfo.fullText;
  const shortText = fullText.slice(0, 200) + "...";

  return (
    <section className={`${bgColor} py-12`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 text-justify">
        <p className={`text-lg md:text-xl leading-relaxed ${textColor}`}>
          <span className="font-semibold" style={{ color: Colors.primary }}>
            Kenya
          </span>{" "}
          {isMobile && !expanded ? shortText : fullText}
        </p>

        {isMobile && (
          <div className="flex justify-center mt-4">
            <button
              onClick={() => setExpanded(!expanded)}
              style={{ backgroundColor: Colors.primary }}
              className="text-white py-2 px-6 rounded-lg font-semibold hover:opacity-90 transition-colors"
            >
              {expanded ? "Read less" : "Read more"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default InfoSection;
