import heroBg from "../../../assets/images/img.jpg";
import { Colors } from "../../../utils/Data";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative flex items-center overflow-hidden mb-10 h-[75vh] sm:h-[80vh] md:h-[85vh] lg:h-[75vh]"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="absolute left-0 right-0 flex"
        style={{
          top: "2rem",
          bottom: "-4rem",
        }}
      >
        <div
          className="
            absolute left-0 top-1/2 -translate-y-1/2 
            w-[250vw] h-[210vw]          /* mobile default */
            sm:w-[150vw] sm:h-[130vw]    /* small screens */
            md:w-[250vw] md:h-[120vw]    /* tablet */
            lg:w-[175vw] lg:h-[80vw]     /* reduced height on large screens */
            rounded-r-full -translate-x-2/3
            transition-all duration-500 ease-in-out
          "
          style={{
            background: `linear-gradient(to bottom, #b54737 35%, #3e603e 100%)`,
            zIndex: 0,
            opacity: 0.9,
          }}
        ></div>
      </div>

      {/* ✅ Content */}
      <div
        className="
          relative z-10 w-full 
          px-4 sm:px-6 md:px-10 lg:px-16 
          text-left text-white 
          flex flex-col justify-center
        "
      >
        <div className="max-w-xs sm:max-w-sm md:max-w-2xl lg:max-w-3xl mx-0">
          {/* ✅ Titles */}
          <div className="px-2 md:px-2 lg:px-6 text-left">
            <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-6xl pt-4 font-bold leading-tight">
              Invest in Kenya
            </h1>
            <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold mt-2 text-white md:text-black">
              Your Gateway to Growth
            </h2>
          </div>

          {/* ✅ Description */}
          <p className="mt-2 sm:mt-3 px-2 sm:px-4 md:px-2 lg:px-6 text-[10px] sm:text-sm md:text-base lg:text-lg text-white md:text-black leading-relaxed max-w-[90%] sm:max-w-md md:max-w-lg lg:max-w-2xl">
            Discover live news, in-depth analysis, and unparalleled investment
            opportunities across all 47 counties. InvestKenya is your trusted
            partner for navigating the dynamic Kenyan market.
          </p>
        </div>

        {/* ✅ Buttons */}
        <div className="mt-3 sm:mt-4 flex flex-col gap-2 px-2 sm:flex-row sm:gap-3 sm:px-4 md:px-2 lg:px-6 items-start w-full">
          {/* Explore Opportunities */}
          <button
            onClick={() => navigate("/opportunities")}
            className="px-3 py-2 text-xs sm:text-sm md:text-base bg-white text-black font-medium rounded-md shadow hover:bg-gray-100 transition w-fit"
          >
            Explore Opportunities
          </button>

          {/* Invest Now */}
          <button
            onClick={() => navigate("/invest-in-kenya")}
            className="px-3 py-2 text-xs sm:text-sm md:text-base border border-white text-white rounded-md hover:bg-white transition w-fit"
            style={{
              "--hover-text": Colors.primary,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = Colors.primary)}
            onMouseLeave={(e) => (e.currentTarget.style.color = "white")}
          >
            Invest Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
