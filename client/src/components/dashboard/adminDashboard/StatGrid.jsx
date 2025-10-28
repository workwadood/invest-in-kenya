import React from "react";
import { motion } from "framer-motion"; // ✅ uncomment this
import StatCard from "../../cards/dashboard/AdminStatCard";

const StatGrid = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        >
          <StatCard stat={stat} />
        </motion.div>
      ))}
    </div>
  );
};

export default StatGrid;
