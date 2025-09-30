import React, { useRef } from "react";
import { Colors } from "../../../utils/Data";

const CountyHero = ({ county }) => {
  const infoRef = useRef(null);

  const handleScroll = () => {
    infoRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Outer wrapper: max width + centered */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-2">
        <div className="grid md:grid-cols-2 gap-8 items-center pt-8 pb-20">
          <div className="md:pr-10 lg:pr-20">
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4 tracking-tight">
              Welcome to {county.name} County
            </h1>

            <p className="text-lg text-gray-700 mb-8">
              {county.description ||
                "A land of opportunity, rich culture, and vibrant communities. Explore our initiatives, services, and the beauty of Garissa."}
            </p>

            <div className="flex space-x-4">
              <button
                style={{ backgroundColor: Colors.primary }}
                className="px-6 py-3 text-white font-medium rounded-lg shadow-md transition duration-150 ease-in-out text-base hover:opacity-90"
                onClick={handleScroll}
              >
                Explore services
              </button>
            </div>
          </div>

          <div className="shadow-2xl rounded-xl overflow-hidden">
            <img
              src={county.image}
              alt={`${county.name} County Skyline`}
              className="w-full h-80 sm:h-96 md:h-[400px] object-cover"
            />
          </div>
        </div>

        {/* Target Section */}
        <div ref={infoRef} id="information" className="pt-20">
          
        </div>
      </div>
    </>
  );
};

export default CountyHero;
