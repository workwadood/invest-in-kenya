import heroBg from "../../../assets/images/kenyabg.png";
import { Colors } from "../../../utils/Data";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative flex items-center overflow-hidden mb-10 h-[75vh] sm:h-[80vh] md:h-[85vh] lg:h-[90vh]"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* ✅ Overlay (Responsive only on Mobile) */}
      <div
        className="absolute left-0 right-0 flex"
        style={{
          top: "1rem",
          bottom: "-4rem",
        }}
      >
        <div
          className="
            absolute left-0 top-1/2 -translate-y-1/2 
            w-[250vw] h-[210vw]
            sm:w-[150vw] sm:h-[130vw]
            md:w-3/4 md:h-[100vw]
            lg:w-[200vw] lg:h-[60vw]
            rounded-r-full -translate-x-2/3
            transition-all duration-500 ease-in-out
          "
          style={{
            background: `linear-gradient(to bottom, #b54737 10%, #3e603e 90%)`,
            zIndex: 0,
            opacity: 0.9,
          }}
        ></div>
      </div>

      {/* ✅ Content */}
      <div
        className="
          relative z-10 w-full 
          px-4 sm:px-6 md:px-10 lg:px-34 
          text-left text-white 
          flex flex-col justify-center
        "
      >
        <div
          className="
            max-w-xs sm:max-w-sm md:max-w-2xl lg:max-w-4xl 
            mx-0 sm:mx-0 
          "
        >
          {/* ✅ Titles */}
          <div className="px-2 md:px-2 lg:px-6 text-left">
            <h1
              className="
                text-xl xs:text-2xl sm:text-4xl md:text-5xl lg:text-6xl 
                font-bold text-white leading-tight
              "
            >
              Invest in Kenya
            </h1>
            <h2
              className="
                text-sm sm:text-lg md:text-2xl lg:text-3xl 
                font-semibold text-white md:text-black mt-2
              "
            >
              Your Gateway to Growth
            </h2>
          </div>

          {/* ✅ Description */}
          <p
            className="
              mt-3 sm:mt-4 
              px-2 sm:px-4 md:px-2 lg:px-6 
              text-[11px] sm:text-base md:text-lg lg:text-2xl 
              text-white md:text-black leading-relaxed 
              max-w-[90%] sm:max-w-md md:max-w-lg lg:max-w-3xl
            "
          >
            Discover live news, in-depth analysis, and unparalleled investment
            opportunities across all 47 counties. InvestKenya is your trusted
            partner for navigating the dynamic Kenyan market.
          </p>
        </div>

        {/* ✅ Buttons */}
        <div
          className="
            mt-5 sm:mt-6 
            flex flex-col sm:flex-row gap-3 sm:gap-4 
            px-2 sm:px-4 md:px-2 lg:px-6 
            items-start sm:items-start
            
            /* ⚡️ MOBILE CHANGE: Add w-full and items-center to center the now-smaller buttons on mobile */
            w-full items-center
          "
        >
          {/* Explore Opportunities Button */}
          <button
            onClick={() => navigate("/opportunities")}
            className="
              max-w-xs w-20px sm:w-auto                              /* ⚡️ MOBILE CHANGE: Added max-w-xs to limit mobile width */
              px-3 py-2 sm:px-6 sm:py-3 
              text-xs sm:text-base 
              bg-white text-black 
              font-medium rounded-md 
              shadow hover:bg-gray-100 
              transition
            "
          >
            Explore Opportunities
          </button>

          {/* Invest Now Button */}
          <button
            onClick={() => navigate("/invest-in-kenya")}
            className="
              max-w-xs w-20px sm:w-auto                              /* ⚡️ MOBILE CHANGE: Added max-w-xs to limit mobile width */
              px-3 py-2 sm:px-6 sm:py-3 
              text-xs sm:text-base 
              border border-white text-white 
              rounded-md hover:bg-white 
              transition
            "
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