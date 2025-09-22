import { Colors } from "../../../utils/Data";

const InfoSection = ({ 
  title, 
  content, 
  highlight = "", 
  bgColor = "bg-blue-50", 
  textColor = "text-gray-600", 
  highlightColor = "text-blue-500" 
}) => {
  return (
    <section className={`${bgColor} py-12`}>
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className={`text-lg md:text-xl leading-relaxed ${textColor}`}>
          {highlight && (
            <span className={`font-semibold ${highlightColor}`}>
              {highlight}{" "}
            </span>
          )}
          {content}
        </p>
      </div>
    </section>
  );
};

export default InfoSection;
