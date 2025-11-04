import React from "react";
import StatGrid from "./StatGrid";
import PendingItems from "./PendingItems";
import { AdminstatsData, pendingItemsData } from "../../../utils/Data";

const AdminDashboardContent = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8 lg:p-10 transition-all duration-300">
      <h1 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 sm:mb-8 text-center sm:text-left">
        Admin Dashboard
      </h1>

      {/* StatGrid is internally responsive (grid system) */}
      <StatGrid stats={AdminstatsData} />

      {/* PendingItems is internally responsive (card/row list) */}
      <PendingItems items={pendingItemsData} />
    </div>
  );
};

export default AdminDashboardContent;