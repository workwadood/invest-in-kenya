import React, { useState } from 'react';
import Header from './HeaderSection';
import LeftPanel from './LeftPanel';
import RightPanel from './RightPanel';
import {allContent} from "../../../utils/Data"

const MainSection = () => {
  const [activeTab, setActiveTab] = useState('counties');
  const [selectedRegion, setSelectedRegion] = useState(null);

 

  // Filter logic
  const filteredContent = allContent.filter(item => {
    const tabMatch = activeTab === 'counties' || item.category === activeTab;
    const regionMatch = !selectedRegion || item.region.toLowerCase().includes(selectedRegion.toLowerCase());
    return tabMatch && regionMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-8 lg:px-1 py-3 flex-col items-center">
      {/* Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex flex-col md:flex-row w-full max-w-7xl mt-4">
        <LeftPanel selectedRegion={selectedRegion} setSelectedRegion={setSelectedRegion} />
        <RightPanel content={filteredContent} />
      </div>
    </div>
  );
};

export default MainSection;
