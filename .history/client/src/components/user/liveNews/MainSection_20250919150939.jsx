import React, { useState } from 'react';
import Header from '../liveNews/HeaderSection';
import LeftPanel from '../liveNews/LeftPanel';
import RightPanel from '../liveNews/RightPanel';

const  MainSection = [
  // ... (your existing opportunitiesData array)
  {
    category: 'Technology',
    title: 'Urban Development Projects Boost Housing Market Across Major Cities',
    county: 'Nairobi Region',
    description: 'Significant urban development projects are transforming cityscapes, with new housing units and commercial spaces attracting investors.',
    image: 'https://images.unsplash.com/photo-1542810634-71277d35dc49?q=80&w=2070&auto=format&fit=crop',
  },
  {
    category: 'Tourism',
    title: 'Tourism Sector Sees Resurgence with New Conservation Initiatives',
    county: 'Rift Valley Region',
    description: 'Kenya’s tourism industry is experiencing a rebound, supported by new conservation efforts and global marketing campaigns.',
    image: 'https://images.unsplash.com/photo-1520607162513-77075950aaa3?q=80&w=2069&auto=format&fit=crop',
  },
  {
    category: 'Technology',
    title: 'Agricultural Sector Embraces New Tech for Enhanced Productivity',
    county: 'Uasin Gishu',
    description: 'Farmers in the Rift Valley region are adopting innovative technologies, including precision agriculture, smart irrigation, and drone surveillance.',
    image: 'https://images.unsplash.com/photo-1627918546597-d8c7c936052f?q=80&w=2070&auto=format&fit=crop',
  },
  {
    category: 'Industry',
    title: 'New Infrastructure Projects Set to Transform Transport Network',
    county: 'Nairobi Region',
    description: 'Several infrastructure developments, roads and railways extensions, are set to improve national transport logistics and efficiency.',
    image: 'https://images.unsplash.com/photo-1623868212622-4a49c9053874?q=80&w=2070&auto=format&fit=crop',
  },
  {
    category: 'Tourism',
    title: 'Urban Development Projects Boost Housing Market Across Major Cities',
    county: 'Rift Valley Region',
    description: 'Significant urban development projects are transforming cityscapes, with new housing units and commercial spaces attracting investors.',
    image: 'https://images.unsplash.com/photo-1549419161-07085c889f41?q=80&w=2070&auto=format&fit=crop',
  },
  {
    category: 'Technology',
    title: 'Agricultural Sector Embraces New Tech for Enhanced Productivity',
    county: 'Uasin Gishu',
    description: 'Farmers in the Rift Valley region are adopting innovative technologies, including precision agriculture, smart irrigation, and drone surveillance.',
    image: 'https://images.unsplash.com/photo-1528629297340-d13134149ba5?q=80&w=2070&auto=format&fit=crop',
  },
];

const regions = [
  { name: 'Northern Region', counties: ['Turkana', 'Marsabit', 'Wajir', 'Garissa', 'Mandera'] },
  { name: 'Coast Region', counties: ['Mombasa', 'Kwale', 'Kilifi', 'Tana River', 'Lamu', 'Taita-Taveta'] },
  { name: 'Lake Region', counties: ['Kisumu', 'Homa Bay', 'Migori', 'Kisii', 'Nyamira'] },
  { name: 'Rift Valley Region', counties: ['Nakuru', 'Narok', 'Baringo', 'Uasin Gishu', 'Eldoret'] },
  { name: 'Nairobi Region', counties: ['Nairobi'] },
  { name: 'Mountain Region', counties: ['Nyeri', 'Murang\'a', 'Kiambu', 'Kirinyaga', 'Nyandarua'] },
];

const App = () => {
  const [activeRegion, setActiveRegion] = useState(null);
  const [activeCategory, setActiveCategory] = useState("Technology");
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOpportunities = opportunitiesData.filter(op => {
    const categoryMatches = activeCategory === 'Counties' || op.category === activeCategory;
    const regionMatches = !activeRegion || op.county === activeRegion || regions.find(r => r.name === activeRegion)?.counties.includes(op.county);
    const searchMatches = op.title.toLowerCase().includes(searchQuery.toLowerCase()) || op.county.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatches && regionMatches && searchMatches;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />
      <div className="flex flex-col lg:flex-row flex-grow">
        <LeftPanel
          activeRegion={activeRegion}
          setActiveRegion={setActiveRegion}
        />
        <RightPanel
          filteredOpportunities={filteredOpportunities}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
      </div>
    </div>
  );
};

export default MainSection;