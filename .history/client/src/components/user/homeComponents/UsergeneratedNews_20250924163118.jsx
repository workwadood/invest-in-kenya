import React from 'react';

const newsItems = [
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=Innovate+Solutions',
    category: 'Innovate Solutions Inc.',
    title: 'Cutting-Edge AI Solutions for Kenyan Enterprises',
    description: 'Innovate Solutions is pioneering AI-driven platforms to optimize operations and enhance decision-making for businesses across various sectors in Kenya.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=Green+Power+Kenya',
    category: 'Green Power Kenya',
    title: 'Investing in Kenya\'s Renewable Energy Future',
    description: 'GreenPower Kenya is expanding its solar and wind energy projects, offering robust investment opportunities in sustainable power generation nationwide.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=AgriTech+Innovations+Ltd.',
    category: 'AgriTech Innovations Ltd.',
    title: 'Transforming Agriculture with Smart Technology',
    description: 'AgriTech Innovations provides advanced solutions including automated irrigation and drone-based crop yields and efficiency for local farmers.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=Safari+Ventures',
    category: 'Safari Ventures',
    title: 'Luxury Eco-Tourism Driving Economic Growth',
    description: 'Safari Ventures offers exclusive eco-friendly tours, promoting sustainable tourism and contributing significantly to local economies and conservation efforts.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=MediCare+Solutions',
    category: 'MediCare Solutions',
    title: 'Pioneering Accessible Healthcare in Rural Kenya',
    description: 'MediCare Solutions is expanding its network of clinics and also mobile health units, bringing the comprehensive services to underserved the communities.',
  },
  {
    image: 'https://placehold.co/400x250/E0E0E0/808080?text=FinServe+Africa',
    category: 'FinServe Africa',
    title: 'Digital Financial Services Expanding Across East Africa',
    description: 'FinServe Africa is at the forefront of digital banking, providing innovative financial products that cater to individuals and small businesses, fostering economic inclusion.',
  },
];

const NewsCard = ({ item }) => (
  <div className="bg-white rounded-xl shadow-lg border border-gray-200">
    <img className="w-full h-48 object-cover rounded-t-xl" src={item.image} alt={item.title} />
    <div className="p-4">
      <div className="flex items-center">
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full">{item.category}</span>
      </div>
      <h3 className="mt-3 text-lg font-bold text-gray-900">{item.title}</h3>
      <p className="mt-2 text-sm text-gray-500">{item.description}</p>
      <a href="#" className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-semibold transition-colors duration-200">
        Read more
        <svg xmlns="http://www.w3.org/2000/svg" className="ml-1 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>
    </div>
  </div>
);

const UserGeneratedNews = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans antialiased">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-8">User-Generated News</h2>
        <div className="grid gap-6 grid-cols-3">
          {newsItems.map((item, index) => (
            <NewsCard key={index} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserGeneratedNews;