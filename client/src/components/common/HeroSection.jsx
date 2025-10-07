import { Link } from "react-router-dom";
import { Colors } from "../../utils/Data";

const HeroSection = ({
  title,
  subtitle,
  buttonText,
  buttonLink,
  textColor = "text-white",
}) => {
  return (
    <section
      style={{
        background: `linear-gradient(to right, #b54737, #3e603e)`,
      }}
      className="py-20 text-center"
    >
      <div className="max-w-4xl mx-auto px-6">
        {/* Title */}
        <h1 className={`text-3xl md:text-5xl font-bold ${textColor}`}>
          {title}
        </h1>

        {/* Subtitle */}
        <p className={`mt-4 text-lg md:text-xl ${textColor}`}>
          {subtitle}
        </p>

        {/* Button */}
        {buttonText && buttonLink && (
          <Link
            to={buttonLink}
            className="mt-6 inline-block bg-white text-gray-900 font-semibold px-6 py-3 rounded-md shadow hover:shadow-lg transition"
          >
            {buttonText}
          </Link>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
