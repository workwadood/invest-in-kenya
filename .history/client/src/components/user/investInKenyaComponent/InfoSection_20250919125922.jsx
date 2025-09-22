import { Colors } from "../../../utils/Data";

const InfoSection = ({
  title,
  content,
  highlight = "",
  bgColor = "bg-blue-50",
  textColor = "text-gray-600",
  highlightColor = "text-blue-500",
}) => {
  return (
    <section className={`${bgColor} py-12`}>
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className={`text-lg md:text-xl leading-relaxed ${textColor}`}>
          {highlight && (
            <span className={`font-semibold ${highlightColor}`}>
              {highlight}{"Kenya"}
            </span>
          )}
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
    </section>
  );
};

export default InfoSection;
