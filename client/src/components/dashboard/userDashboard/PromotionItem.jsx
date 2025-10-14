import { statusColors } from "../../../utils/Data";

const getStatusColorClasses = (status) =>
  statusColors[status] ||
  `bg-indigo-100 text-indigo-800 ring-1 ring-inset ring-indigo-200`;

const PromotionItem = ({ promo, onClick }) => (
  <li
    onClick={onClick}
    className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 px-4 sm:px-6 py-4 transition duration-150 ease-in-out hover:bg-indigo-50/50 cursor-pointer"
  >
    <div className="flex-1 min-w-0">
      <p className="font-semibold text-base sm:text-lg text-gray-900 truncate">
        {promo.title}
      </p>
      <p className="text-sm text-gray-500 mt-0.5 truncate">
        {promo.businessName}
      </p>
    </div>

    <div className="flex flex-wrap sm:flex-nowrap justify-between sm:justify-end items-center gap-2 sm:gap-4 w-full sm:w-auto">
      <span
        className={`inline-flex items-center justify-center w-28 h-8 text-xs sm:text-sm font-medium rounded-full ${getStatusColorClasses(
          promo.status
        )}`}
      >
        {promo.status}
      </span>
      <div className="text-xs sm:text-sm text-gray-700 font-medium">
        Valid Till: {promo.validTo === "N/A" ? "Ongoing" : promo.validTo}
      </div>
    </div>
  </li>
);

export default PromotionItem;
