import React from "react";
import { Colors } from "../../../utils/Data"; // ✅ adjust path if needed

const Loader = () => {
  const primary = Colors.primary || "#4f46e5"; // fallback if undefined

  return (
    <div className="flex justify-center items-center h-64 w-full rounded-xl p-8">
      <div className="relative w-24 h-24">
        {/* Outer ring - slower spin */}
        <div
          className="absolute w-24 h-24 border-8 border-gray-200 rounded-full animate-spin"
          style={{
            borderTopColor: `${primary}55`, // lighter version of primary (with opacity)
            animationDuration: "2s",
          }}
        ></div>

        {/* Inner ring - faster spin */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                     w-12 h-12 border-8 border-b-transparent rounded-full animate-spin"
          style={{
            borderColor: primary,
            borderBottomColor: "transparent",
            boxShadow: `0 0 20px ${primary}80`,
            animationDuration: "1s",
          }}
        ></div>

        {/* Center pulsing dot */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                     w-4 h-4 rounded-full animate-pulse opacity-80"
          style={{ backgroundColor: primary }}
        ></div>
      </div>
    </div>
  );
};

export default Loader;
