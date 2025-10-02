import React, { useState } from "react";
import BusinessFormModal from "./BusinessFormModal";
import { PlusIcon } from "@heroicons/react/24/outline";
// Assuming Colors, statsCardsData, and statusColors are defined in your data files
import { Colors, statsCardsData, statusColors } from "../../../utils/Data"; 
import StatCard from "../../../components/common/cards/StatCard"; // reusable StatCard

const Promotions = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Enhanced promotion data with more fields for a richer UI (if you decide to use them later)
  const [promotionsList, setPromotionsList] = useState([
    { title: "Export Ready Program", businessName: "Tech Co.", status: "Active", validFrom: "2025-01-01", validTo: "2025-12-31" },
    { title: "Startup Grant", businessName: "Startup Hub", status: "Pending", validFrom: "2025-03-01", validTo: "2025-06-30" },
    { title: "SME Digitalization Support", businessName: "Digital Partners", status: "Draft", validFrom: "N/A", validTo: "N/A" },
    { title: "Market Expansion Fund", businessName: "Global Trade Ltd.", status: "Expired", validFrom: "2024-01-01", validTo: "2024-12-31" },
  ]);

  const handleAddPromotion = (promoData) => {
    // Ensuring new promo has all necessary fields
    const newPromo = {
      title: promoData.title,
      businessName: promoData.businessName,
      description: promoData.description || "",
      status: "Pending",
      validFrom: promoData.validFrom || new Date().toISOString().slice(0, 10), // Use current date as default
      validTo: promoData.validTo || "N/A",
      media: promoData.media || null,
    };
    // Add the new promotion to the top of the list
    setPromotionsList([newPromo, ...promotionsList]);
    setIsModalOpen(false);
  };

  // --- UI Enhancements ---
  // A clean, modern primary color for the button/highlight
  const primaryColor = Colors.primary || "#4F46E5"; // Defaulting to a nice indigo if undefined
  
  // Custom status color map for a professional look (using Tailwind's built-in colors where possible)
  const getStatusColorClasses = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 ring-1 ring-inset ring-green-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 ring-1 ring-inset ring-yellow-200";
      case "Draft":
        return "bg-gray-100 text-gray-800 ring-1 ring-inset ring-gray-200";
      case "Expired":
        return "bg-red-100 text-red-800 ring-1 ring-inset ring-red-200";
      default:
        // Use the passed statusColors or a professional default
        return statusColors[status] || "bg-indigo-100 text-indigo-800 ring-1 ring-inset ring-indigo-200"; 
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 w-full max-w-8xl mx-auto min-h-screen bg-gray-50 font-sans">
      
      <header className="mb-8">
        <h1 className="text-2xl font-bold leading-tight tracking-tight text-gray-900">
          Business Promotions Management
        </h1>
        <p className="text-lg text-gray-500 mt-1">
          Oversee and manage all active, pending, and draft promotional programs.
        </p>
      </header>
      
      {/* Stats Cards Row - **NO CHANGES TO STATCARD FUNCTIONALITY** */}
      <div className="grid grid-cols-1 mb-10 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-5">
        {statsCardsData.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* --- Section Divider: Promotions Overview --- */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          All Promotions ({promotionsList.length})
        </h2>
        
        {/* Action Button - Moved to a prominent spot for better UX */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 rounded-lg shadow-lg font-semibold text-base flex items-center gap-2 transition duration-150 ease-in-out transform hover:scale-[1.02] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-opacity-50"
          style={{ backgroundColor: primaryColor, color: "#fff", borderColor: primaryColor, "--tw-ring-color": primaryColor }}
        >
          <PlusIcon className="w-5 h-5" /> 
          Add New Promotion
        </button>
      </div>

      {/* Category Highlight - Refined to be a clean banner/tag */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-md mb-8">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-700">Category Filter:</h3>
          <span
            className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ring-2 ring-inset"
            style={{ backgroundColor: primaryColor + '1A', color: primaryColor, "--tw-ring-color": primaryColor + '80' }}
          >
            Business Promotions
          </span>
        </div>
      </div>

      {/* Promotions List - Clean, card-like design with better spacing/typography */}
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
        {promotionsList.length === 0 ? (
          <div className="p-10 text-center text-gray-500 text-lg">
            <p className="mb-2">No promotions have been created yet.</p>
            <p>Click "Add New Promotion" to get started!</p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {promotionsList.map((promo, idx) => (
              <li 
                key={idx}
                className="flex justify-between items-center gap-4 px-6 py-4 transition duration-150 ease-in-out border-b hover:bg-indigo-50/50 cursor-pointer"
                onClick={() => console.log("Viewing promotion:", promo.title)}
              >
                {/* Title & Business Name Group */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-lg text-gray-900 truncate">
                    {promo.title}
                  </p>
                  <p className="text-sm text-gray-500 mt-0.5 truncate">
                    {promo.businessName}
                  </p>
                </div>
                
                {/* Status Badge */}
                <span
                  className={`px-3 py-1.5 text-sm font-medium rounded-full whitespace-nowrap ${getStatusColorClasses(promo.status)}`}
                >
                  {promo.status}
                </span>

                {/* Optional: Date Range (Adds more visual info) */}
                <div className="hidden sm:block text-right min-w-[150px]">
                    <p className="text-xs font-medium text-gray-400">Valid Till</p>
                    <p className="text-sm text-gray-700 font-medium mt-0.5">{promo.validTo === "N/A" ? "Ongoing" : promo.validTo}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Promotion Modal - Remains unchanged */}
      <BusinessFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddPromotion}
      />
    </div>
  );
};

export default Promotions;