import React from "react";
import { CheckCircle2 } from "lucide-react";
import { Colors } from "../../../utils/Data";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";


const PendingItems = ({ items }) => {
  const navigate = useNavigate();

  const handleNavigation = (category) => {
    const targetTab =
      category === "News"
        ? "Review News"
        : category === "Promotion"
        ? "Review Promotion"
        : "Dashboard";

    navigate("/admin-dashboard", { state: { targetTab } });
  };

  return (
    <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-lg border border-gray-100 transition-all duration-300">
      <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-5 sm:mb-6 text-center sm:text-left">
        Action Center & Recent Activity
      </h2>

      {items.length === 0 ? (
        <div className="text-gray-500 text-center py-8 flex flex-col items-center gap-2">
          <CheckCircle2 className="w-8 h-8 text-green-500" />
          <p className="text-sm sm:text-base font-medium">
            🎉 No pending actions — everything looks great!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map(({ title, category, date }, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              // Modified for better mobile stacking: use a consistent border for card-like separation
              className="flex flex-col sm:flex-row sm:items-center justify-between 
                border-b border-gray-100 pb-4 sm:py-4 last:border-0 last:pb-0
                hover:bg-gray-50 transition-all duration-200 rounded-lg p-2 -mx-2" // Added padding for card-like hover effect
            >
              {/* Left Section (Title and Data/Category) */}
              <div className="flex-1 min-w-0 pr-0 sm:pr-4 mb-3 sm:mb-0">
                <p className="text-gray-800 truncate font-semibold text-base sm:text-lg">
                  {title}
                </p>
                {/* Responsive Stacking of Category and Date */}
                <div className="flex flex-col sm:flex-row sm:items-center mt-1 gap-2 sm:gap-3">
                  {/* Category/Status Data (First Line on Mobile) */}
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full capitalize bg-gray-100 text-gray-700 w-fit">
                    {category}
                  </span>
                  {/* Date (Second Line on Mobile) */}
                  <span className="text-sm text-gray-500 mt-1 sm:mt-0">
                    Submitted: {date}
                  </span>
                </div>
              </div>

              {/* Right Section (Action Button) */}
              {category !== "System" && (
                <button
                  onClick={() => handleNavigation(category)}
                  className="w-full sm:w-auto px-4 sm:px-5 py-2 text-sm font-medium rounded-lg shadow-md 
                    transition-all duration-200 transform hover:scale-[1.03] hover:shadow-lg text-white"
                  style={{
                    backgroundColor: Colors.primary,
                  }}
                >
                  {category === "News"
                    ? "Review News"
                    : category === "Promotion"
                    ? "Review Promotion"
                    : "Review"}
                </button>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PendingItems;