import heroBg from "../../../assets/images/kenyabg.png"; // your background image
import { Colors } from "../../../utils/Data";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative h-[80vh] md:h-[85vh] lg:h-[90vh] flex items-center overflow-hidden mb-10"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay using primary color */}
      <div className="absolute inset-0 flex">
        <div
          className="w-full md:w-3/4 lg:w-2/3 rounded-r-full"
          style={{ backgroundColor: `${Colors.primary}CC` }} // CC = 80% opacity
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 md:px-10 lg:px-34 text-left text-white">
        <div className="max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-4xl">
          {/* HeroTitle */}
          <div className="px-4 md:px-2 lg:px-6 text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Invest in Kenya
            </h1>
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-black mt-2">
              Your Gateway to Growth
            </h2>
          </div>

          {/* HeroDescription */}
          <p
            className="
              mt-4 px-4 sm:px-6 md:px-2 lg:px-6
              text-base sm:text-lg md:text-xl lg:text-2xl
              text-black leading-relaxed
              max-w-md sm:max-w-lg md:max-w-md lg:max-w-3xl
            "
          >
            Discover live news, in depth analysis and unparallel investment
            opportunities across all 47 countries. InvestKenya is your trusted
            partner for navigating the dynamic Kenyan market.
          </p>
        </div>

        {/* HeroButtons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-2 sm:gap-4 px-2 sm:px-4 md:px-2 lg:px-6 items-start sm:items-start">
          <button
            onClick={() => navigate("/opportunities")}
            className="
              w-[130px] px-2 py-[6px] text-[11px] ml-2   
              sm:ml-0 sm:w-auto sm:px-4 sm:py-2 sm:text-sm  
              md:px-6 md:py-3 md:text-base        
              bg-white text-black font-medium rounded-md shadow hover:bg-gray-100
            "
          >
            Explore Opportunities
          </button>

          <button
            onClick={() => navigate("/invest-in-kenya")}
            className="
    w-[130px] px-2 py-[6px] text-[11px] ml-2  
    sm:ml-0 sm:w-auto sm:px-4 sm:py-2 sm:text-sm  
    md:px-6 md:py-3 md:text-base          
    border border-white text-white rounded-md 
    hover:bg-white transition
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
