import React from "react";
import Card from "../../common/QuickLinkCard";
import {
  IoBulbOutline,
  IoBriefcaseOutline,
  IoInformationCircleOutline,
  IoGlobeOutline,
  IoSchoolOutline,
  IoHeartOutline,
  IoNutritionOutline,
  IoBusinessOutline,
} from "react-icons/io5";

const QuickLinksSection = () => {
  // Pass the icon as a **component**, not JSX
  const cards = [
    {
      title: "Why Kenya?",
      description:
        "Discover compelling reasons why Kenya is ideal destination for next investment.",
      icon: IoBulbOutline,
    },
    {
      title: "Business Opportunities",
      description:
        "Explore high-potential sectors and emerging markets offering returns on investment",
      icon: IoBriefcaseOutline,
    },
    {
      title: "Region Information",
      description:
        "Detailed profiles of Kenya’s regions, highlighting all 47 Counties.",
      icon: IoInformationCircleOutline,
    },
    {
      title: "Government Services",
      description:
        "Access essential government services and regulatory information for investors.",
      icon: IoGlobeOutline,
    },
    {
      title: "Education by Country",
      description:
        "Learn about educational facilities and workforce related programs in countries.",
      icon: IoSchoolOutline,
    },
    {
      title: "Health by Country",
      description:
        "Understand healthcare infrastructure and health initiatives across countries.",
      icon: IoHeartOutline,
    },
    {
      title: "Agriculture",
      description:
        "Discover sports facilities, development programs, events across countries.",
      icon: IoNutritionOutline,
    },
    {
      title: "Tourism",
      description:
        "Explore financial services, bank, investment opportunity available in each county.",
      icon: IoBusinessOutline,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-2 py-3">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center sm:text-left">
        Quick Links
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <Card key={index} {...card} />
        ))}
      </div>
    </div>
  );
};

export default QuickLinksSection;
