import React, { useState } from "react";
import Header from "./HeaderSection";
import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";
import { allContent } from "../../../utils/Data";

const MainSection = () => {
  const [activeTab, setActiveTab] = useState("counties");
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [selectedCounty, setSelectedCounty] = useState(null);

  // Filter logic: by tab, region, and county
  const filteredContent = allContent.filter((item) => {
    const tabMatch = activeTab === "counties" || item.category === activeTab;
    const regionMatch =
      !selectedRegion ||
      item.region.toLowerCase() === selectedRegion.toLowerCase();
    const countyMatch =
      !selectedCounty ||
      item.county?.toLowerCase() === selectedCounty.toLowerCase();
    return tabMatch && regionMatch && countyMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 flex-col items-center mb-16">
      {/* Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex flex-col md:flex-row w-full max-w-7xl mt-4 md:gap-x-6">
        <LeftPanel
          selectedRegion={selectedRegion}
          setSelectedRegion={setSelectedRegion}
          selectedCounty={selectedCounty}
          setSelectedCounty={setSelectedCounty}
        />
        <RightPanel content={filteredContent} />
      </div>
    </div>
  );
};

export default MainSection;
