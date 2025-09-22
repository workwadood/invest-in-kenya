import React, { useState } from 'react';
import Header from './HeaderSection';
import LeftPanel from './LeftPanel';
import RightPanel from './RightPanel';

const MainSection = () => {
  const [activeTab, setActiveTab] = useState('counties');
  const [selectedRegion, setSelectedRegion] = useState(null);

  // Sample data for the content cards
  const allContent = [
    {
      id: 1,
      title: 'Tourist Sector Sees Resurgence With New Conservation Initiatives',
      description: 'Kenya’s tourism industry is experiencing renewed growth trajectory, buoyed by ambitious conservation and targeted marketing campaigns.',
      region: 'coast',
      category: 'tourism',
      image: 'https://placehold.co/500x300/e0e0e0/ffffff?text=Tourist+Sector',
      time: '1 day ago',
    },
    {
      id: 2,
      title: 'Urban Development Projects Boost Housing Market Access Major Cities',
      description: 'Significant urban development projects are reshaping city skylines and providing housing options across Nairobi, Eldoret, and other major cities.',
      region: 'nairobi',
      category: 'business',
      image: 'https://placehold.co/500x300/a0a0a0/ffffff?text=Urban+Development',
      time: '1 day ago',
    },
    {
        id: 3,
        title: 'Urban Development Projects Boost Housing Market Access Major Cities',
        description: 'Significant urban development projects are reshaping city skylines and providing housing options across Nairobi, Eldoret, and other major cities.',
        region: 'nairobi',
        category: 'business',
        image: 'https://placehold.co/500x300/a0a0a0/ffffff?text=Urban+Development',
        time: '1 day ago',
      },
    // ... rest of your data
  ];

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
