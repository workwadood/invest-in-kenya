import React from 'react';

const culturalData = [
  {
    category: "Explore Kenya's natural wonders",
    title: "Safari Expeditions",
    description: "Embark on an epic safari to witness the Big Five in their natural habitat.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+1"
  },
  {
    category: "Explore Kenya's natural wonders",
    title: "Mount Kenya Trekking",
    description: "Conquer Africa's second-highest peak and enjoy breathtaking views.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+2"
  },
  {
    category: "Explore Kenya's natural wonders",
    title: "Diani Beach & Watersports",
    description: "Relax on pristine white sands or dive into exhilarating ocean adventures.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+3"
  },
  {
    category: "Explore Kenya's natural wonders",
    title: "Great Rift Valley Exploration",
    description: "Discover the geological marvels and diverse landscapes of the Rift Valley.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+4"
  },
  {
    category: "Immerse yourself in the diverse cultural tapestry of Kenya",
    title: "Swahili Heritage",
    description: "Explore the ancient coastal towns and rich Islamic influences of the Swahili.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+5"
  },
  {
    category: "Immerse yourself in the diverse cultural tapestry of Kenya",
    title: "Kenyan Festivals",
    description: "Join the celebrations, experiencing the vibrant music, dance, and food of local festivals.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+6"
  },
  {
    category: "Immerse yourself in the diverse cultural tapestry of Kenya",
    title: "Music and Dance",
    description: "Feel the rhythm of Kenya through its diverse musical styles and energetic dance forms.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+7"
  },
  {
    category: "Immerse yourself in the diverse cultural tapestry of Kenya",
    title: "Traditional Art & Crafts",
    description: "Discover exquisite hand-made crafts, from intricate carvings to colorful beadwork.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+8"
  },
  {
    category: "Experience Kenya's lively entertainment scene",
    title: "Nairobi's Nightlife",
    description: "Discover the bustling clubs, bars, and live music venues of the capital.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+9"
  },
  {
    category: "Experience Kenya's lively entertainment scene",
    title: "Coastal Festivals",
    description: "Immerse yourself in the unique cultural festivals along the Kenyan coast.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+10"
  },
  {
    category: "Experience Kenya's lively entertainment scene",
    title: "Marathon Heritage",
    description: "Experience Kenya's legendary long-distance runners and their incredible achievements.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+11"
  },
  {
    category: "Experience Kenya's lively entertainment scene",
    title: "Football Passion",
    description: "Join in the fervent support for local and national football teams.",
    imageUrl: "https://placehold.co/800x400/D0F0C0/000000?text=Placeholder+Image+12"
  }
];

const CultureCard = ({ title, description, imageUrl }) => {
  return (
    <div className="flex flex-col h-full rounded-lg overflow-hidden shadow-lg border border-gray-200">
      <img
        src={imageUrl}
        alt={title}
        className="w-full object-cover"
      />
      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">{title}</h3>
          <p className="text-gray-700 leading-relaxed text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
};

const CultureAndTourism = () => {
  const groupedData = culturalData.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        {Object.entries(groupedData).map(([category, items], index) => (
          <div key={index} className="mb-12">
            <p className="text-gray-700 text-lg md:text-xl text-center mb-8">{category}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {items.map((item, itemIndex) => (
                <CultureCard
                  key={itemIndex}
                  title={item.title}
                  description={item.description}
                  imageUrl={item.imageUrl}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CultureAndTourism;