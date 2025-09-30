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
import {
  FaStethoscope,
  FaPlane,
  FaGraduationCap,
  FaHeartbeat,
  FaLeaf,
  FaSolarPanel,
  FaShieldAlt,
  FaShoppingCart,
  FaBriefcase,
  FaLaptopCode,
  FaTruck,
  FaBolt,
  FaIndustry,
  FaHardHat,
  FaCity,
  FaBuilding, FaFileAlt, FaBalanceScale, FaLandmark, FaMapMarkedAlt, FaHardHat, FaHandshake, FaChartLine, FaGavel, FaGift, FaUsers, FaRoad
} from "react-icons/fa";
// import {
//   FiBriefcase,
//   FiBookOpen,
//   FiCpu,
//   FiMapPin,
//   FiTrendingUp,
//   FiHeart,
// } from "react-icons/fi";

import NorthernRegionImage from "../assets/images/NorthRegion.avif";
import NairobiRegionImage from "../assets/images/NairobiRegion.avif";
import RiftValleyRegionImage from "../assets/images/RiftValleyRegion.avif";
import LakeRegionImage from "../assets/images/LakeRegion.avif";
import MountainRegionImage from "../assets/images/MountainRegion.avif";
import CoastRegionImage from "../assets/images/CoastRegion.avif";

//Navbar Links
export const navbarLinks = [
  { id: 1, title: "Home", path: "/" },
  { id: 2, title: "Invest in Kenya", path: "/invest-in-kenya" },
  { id: 3, title: "News", path: "/live-news" },
  { id: 4, title: "About us", path: "/about-us" },
  { id: 5, title: "Terms of Use", path: "/terms-of-use" },
  { id: 6, title: "Regions", path: "/regions" },
  { id: 7, title: "Privacy Policy", path: "/privacy-policy" },
];

export const Colors = {
  primary: "#6097D4",
  dark: "#2E5B9A",
  light: "#A7C8F0",
  hover: "hover:text-[#6097D4]", // sirf hover pe primary blue
  ring: "focus:ring-[#6097D4]", // input focus ring
};
//Regions
export const regions = [
  "All Regions",
  "Northern Region",
  "Nairobi Region",
  "Rift Valley Region",
  "Lake Region",
  "Mountain Region",
  "Coast Region",
];
//LatestNews

export const newsItems = [
  {
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    title: "Economy Shows Resilience Amid Global Challenges",
    description:
      "Despite global economic headwinds, Kenya’s economy demonstrates robust growth in sectors, strategic government policies and private sector investment. Analysts predict continued expansion.",
    date: "September, 2025",
    region: "Nairobi Region",
  },
  {
    img: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=800&q=80",
    title: "Innovation for Agricultural Output in Rift Valley",
    description:
      "New farming technologies and sustainable practices are significantly enhancing agricultural productivity in Kenya’s Rift Valley region, promising higher yields and food security as well.",
    date: "August, 2025",
    region: "Nairobi Region",
  },
  {
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    title: "Tech Hub Attracts Major International Investment",
    description:
      "Nairobi’s burgeoning tech scene continues to draw significant foreign direct investment, solidifying its position as East Africa’s leading innovation hub. Startups are scaling rapidly.",
    date: "September, 2025",
    region: "Nairobi Region",
  },
  {
    img: "https://images.unsplash.com/photo-1735044029048-a9dd1e106f05?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8S2VueWElMjBDb21taXRzJTIwUmVuZXdhYmxlJTIwRW5lcmd5JTIwRXhwYW5zaW9uJTIwYnklMjAyMDMwJTIwa2VueWF8ZW58MHx8MHx8fDI%3D",
    title: "Kenya Commits Renewable Energy Expansion by 2030",
    description:
      "The Kenyan government has unveiled ambitious plans to significantly increase its energy capacity by 2030, targeting solar, wind, and geothermal projects to power national development.",
    date: "September, 2025",
    region: "Mountain Region",
  },
  {
    img: "https://images.unsplash.com/photo-1751358016973-88b94f5ca474?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RWFzZSUyMG9mJTIwRG9pbmclMjBCdXNpbmVzcyUyMEFjcm9zcyUyMEtlbnlhbiUyMENvdW50cmllcyUyMGtlbnlhfGVufDB8fDB8fHwy",
    title: "Ease of Doing Business Across Kenyan Countries",
    description:
      "Recent reforms aimed at streamlining regulations and reducing bureaucratic hurdles have led to a notable improvement in the ease of doing business across various Kenyan counties.",
    date: "August, 2025",
    region: "Nairobi Region",
  },
  {
    img: "https://images.unsplash.com/photo-1631769061480-baac95ff4b29?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Infrastructure Projects to Boost Regional Trade",
    description:
      "Several large-scale infrastructure projects, including new roads and railway lines, are underway across Kenya, poised to enhance connectivity and stimulate regional trade.",
    date: "September, 2025",
    region: "Mountain Region",
  },
  {
    img: "https://images.unsplash.com/photo-1705579610353-ffd640d857e9?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Research Institutes Lead Breakthrough in Technology",
    description:
      "Local research institutions are at the forefront of agricultural biotechnology, developing new crop varieties resistant to drought and disease, addressing food security challenges.",
    date: "July, 2025",
    region: "Mountain Region",
  },

  {
    img: "https://images.unsplash.com/photo-1718001491892-7cb99cf980f1?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Tourism Sector Rebounds Strongly Post-Pandemic",
    description:
      "Kenya’s vibrant tourism sector has experienced a robust recovery, with increased international arrivals and investment in new hospitality ventures, signaling a promising outlook.",
    date: "August, 2025",
    region: "Mountain Region",
  },
  {
    img: "https://images.unsplash.com/photo-1637997840847-5e385c00a1a4?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Government Boosts Funding for Technical and Vocational Training",
    description:
      "Increased government allocation for Technical and Vocational Education and Training (TVET) aims to equip Kenyan youth with essential skills for fostering economic development.",
    date: "September, 2025",
    region: "Rift Valley Region",
  },
];

//User Generated News
export const GeneratednewsItems = [
  {
    image: "https://images.unsplash.com/photo-1562910859-be83f1df7b56",
    category: "Innovate Solutions Inc.",
    title: "Cutting-Edge AI Solutions for Kenyan Enterprises",
    description:
      "Innovate Solutions is pioneering AI-driven platforms to optimize operations and enhance decision-making for businesses across various sectors in Kenya.",
  },
  {
    image: "https://images.unsplash.com/photo-1568635186802-574f2a38acd3",
    category: "Green Power Kenya",
    title: "Investing in Kenya's Renewable Energy Future",
    description:
      "GreenPower Kenya is expanding its solar and wind energy projects, offering robust investment opportunities in sustainable power generation nationwide.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1669060354309-1efb48f4164d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VHJhbnNmb3JtaW5nJTIwQWdyaWN1bHR1cmUlMjB3aXRoJTIwU21hcnQlMjBUZWNobm9sb2d5JTIwa2VueWF8ZW58MHx8MHx8fDA%3D",
    category: "AgriTech Innovations Ltd.",
    title: "Transforming Agriculture with Smart Technology",
    description:
      "AgriTech Innovations provides advanced solutions including automated irrigation and drone-based crop yields and efficiency for local farmers.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1634662101368-fa8021773862?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8THV4dXJ5JTIwRWNvJTIwVG91cmlzbSUyMERyaXZpbmclMjBFY29ub21pYyUyMEdyb3d0aCUyMGtlbnlhfGVufDB8fDB8fHww",
    category: "Safari Ventures",
    title: "Luxury Eco-Tourism Driving Economic Growth",
    description:
      "Safari Ventures offers exclusive eco-friendly tours, promoting sustainable tourism and contributing significantly to local economies and conservation efforts.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1727847317356-b9314561e57a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UGlvbmVlcmluZyUyMEFjY2Vzc2libGUlMjBIZWFsdGhjYXJlJTIwaW4lMjBSdXJhbCUyMEtlbnlhJTIwa2VueWF8ZW58MHx8MHx8fDA%3D",
    category: "MediCare Solutions",
    title: "Pioneering Accessible Healthcare in Rural Kenya",
    description:
      "MediCare Solutions is expanding its network of clinics and also mobile health units, bringing the comprehensive services to underserved the communities.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1742302053340-b503a08f138d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8RGlnaXRhbCUyMEZpbmFuY2lhbCUyMFNlcnZpY2VzJTIwRXhwYW5kaW5nJTIwQWNyb3NzJTIwRWFzdCUyMEFmcmljYSUyMGtlbnlhfGVufDB8fDB8fHww",
    category: "FinServe Africa",
    title: "Digital Financial Services Expanding Across East Africa",
    description:
      "FinServe Africa is at the forefront of digital banking, providing innovative financial products that cater to individuals and small businesses, fostering economic inclusion.",
  },
];

//QuickLinks Card
export const quickLinksCards = [
  {
    title: "Why Kenya?",
    description:
      "Discover compelling reasons why Kenya is ideal destination for next investment.",
    icon: IoBulbOutline,
    path: "/invest-in-kenya",
  },
  {
    title: "Business Opportunities",
    description:
      "Explore high-potential sectors and emerging markets offering returns on investment",
    icon: IoBriefcaseOutline,
    path: "/opportunities",
  },
  {
    title: "Region Information",
    description:
      "Detailed profiles of Kenya’s regions, highlighting all 47 Counties.",
    icon: IoInformationCircleOutline,
    path: "/regions",
  },
  {
    title: "Government Services",
    description:
      "Access essential government services and regulatory information for investors.",
    icon: IoGlobeOutline,
    path: "/government-services",
  },
  {
    title: "Education by Country",
    description:
      "Learn about educational facilities and workforce related programs in countries.",
    icon: IoSchoolOutline,
    path: "/education",
  },
  {
    title: "Health by Country",
    description:
      "Understand healthcare infrastructure and health initiatives across countries.",
    icon: IoHeartOutline,
    path: "/health",
  },
  {
    title: "Agriculture",
    description:
      "Discover sports facilities, development programs, events across countries.",
    icon: IoNutritionOutline,
    path: "/agriculture",
  },
  {
    title: "Tourism",
    description:
      "Explore financial services, bank, investment opportunity available in each county.",
    icon: IoBusinessOutline,
    path: "/tourism",
  },
];

//UsefullResources

// src/utils/Data.js
export const resourceCards = [
  {
    title: "Information Technology",
    description:
      "Kenya's thriving tech sector, often referred to as 'Silicon Savannah', offers robust opportunities in software development, fintech, and innovation.",
    image:
      "https://images.unsplash.com/photo-1752850903501-4307079e0c4a?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Agriculture & Agro-processing",
    description:
      "As the backbone of the economy, agriculture presents vast potential in value addition, sustainable farming, and export-oriented ventures.",
    image:
      "https://images.unsplash.com/photo-1668693313227-bb3ba60416cb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QWdyaWN1bHR1cmUlMjAlMjYlMjBBZ3JvJTIwcHJvY2Vzc2luZyUyMGluJTIwa2VueWF8ZW58MHx8MHx8fDI%3D",
  },
  {
    title: "Energy Sector",
    description:
      "Invest in Kenya's diverse energy landscape, from renewable sources like geothermal and wind to traditional power generation and distribution.",
    image:
      "https://images.unsplash.com/photo-1568635186802-574f2a38acd3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8RW5lcmd5JTIwU2VjdG9yaW4lMjBrZW55YXxlbnwwfHwwfHx8Mg%3D%3D",
  },
  {
    title: "Explore Kenya's Regions",
    description:
      "Dive deep into the unique investment landscapes of Kenya's 47 counties. Discover local opportunities, key demographics, and regional advantages tailored to your interests.",
    image:
      "https://images.unsplash.com/photo-1696299871960-59ae209db58b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fEV4cGxvcmUlMjBLZW55YSdzJTIwUmVnaW9ucyUyMGtlbnlhfGVufDB8fDB8fHwy",
  },
];

//KenyaCardsSection card data

export const cardData = [
  {
    icon: FaLeaf,
    title: "Agriculture",
    description:
      "Fertile lands and diverse climates offer vast opportunities in farming, agro-processing,export.",
  },
  {
    icon: FaStethoscope,
    title: "Health",
    description:
      "A hub for innovation with better hospitals, developed machinery and advance treatments",
  },
  {
    icon: FaPlane,
    title: "Tourism",
    description:
      "Fertile lands and diverse climates offer vast opportunities in farming, agro-processing,export.",
  },
  {
    icon: FaGraduationCap,
    title: "Education",
    description:
      "Introduced to provide universal access to primary schooling, significantly increasing enrollment rates across all counties",
  },
];

//News card
// A simple data set for the news articles
export const newsData = [
  {
    source: "Standard Media",
    title: "Kenya's Economy Shows Resilience Amidst Global Challenges",
    description:
      "New reports indicate a robust performance in key sectors, attracting significant foreign direct investment. The Central Bank of Kenya forecasts continued growth into the next fiscal year.",
    image:
      "https://images.unsplash.com/photo-1565034400517-468559dcb666?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8S2VueWEncyUyMEVjb25vbXklMjBTaG93cyUyMFJlc2lsaWVuY2UlMjBBbWlkc3QlMjBHbG9iYWwlMjBDaGFsbGVuZ2VzfGVufDB8fDB8fHww",
    category: "Standard Media",
  },
  {
    source: "The Star",
    title: "Technology Sector Boom: Startups Secure Record Funding",
    description:
      "Kenyan tech startups have achieved unprecedented funding rounds, driven by innovations in fintech, agri-tech, and e-commerce. Government support programs are playing a crucial role.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    category: "The Star",
  },
  {
    source: "Citizen Digital",
    title: "Tourism Sector Rebounds Strongly Post-Pandemic",
    description:
      "Visitor numbers have surged, with national parks and coastal resorts reporting near-full capacities. Strategic marketing campaigns and the improved infrastructure are key drivers.",
    image:
      "https://plus.unsplash.com/premium_photo-1661686395953-0aaf6d9c383b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VG91cmlzbSUyMFNlY3RvciUyMFJlYm91bmRzJTIwU3Ryb25nbHklMjBQb3N0JTIwUGFuZGVtaWMlMjBpbiUyMGtlbnlhfGVufDB8fDB8fHww",
    category: "Citizen Digital",
  },
  {
    source: "People Daily",
    title: "Agricultural Exports Hit New Highs, Boosting Rural Economies",
    description:
      "Kenya's agricultural exports, particularly tea, coffee, and horticultural products, have seen record volumes and prices, bringing prosperity to farming communities and attracting agri-business investments.",
    image:
      "https://images.unsplash.com/photo-1663003440160-423a0a4e057e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8QWdyaWN1bHR1cmFsJTIwRXhwb3J0cyUyMEhpdCUyME5ldyUyMEhpZ2hzJTJDJTIwQm9vc3RpbmclMjBSdXJhbCUyMEVjb25vbWllcyUyMGluJTIwa2VueWF8ZW58MHx8MHx8fDA%3D",
    category: "People Daily",
  },
  {
    source: "KBC",
    title: "Infrastructure Projects Accelerate Across the Country",
    description:
      "Major road, rail, and port expansion projects are progressing ahead of schedule, enhancing connectivity and reducing logistical costs for businesses. This is creating new investment corridors.",
    image:
      "https://plus.unsplash.com/premium_photo-1694475353240-5e20c0de9b85?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8SW5mcmFzdHJ1Y3R1cmUlMjBQcm9qZWN0cyUyMEFjY2VsZXJhdGUlMjBBY3Jvc3MlMjB0aGUlMjBDb3VudHJ5JTIwaW4lMjBrZW55YXxlbnwwfHwwfHx8MA%3D%3D",
    category: "KBC",
  },
  {
    source: "Standard Media",
    title: "Renewable Energy Investments Position Kenya as a Green Leader",
    description:
      "With abundant geothermal, solar, and wind resources, Kenya is rapidly expanding its renewable energy capacity, making it an attractive destination for green investments and sustainable development projects.",
    image:
      "https://plus.unsplash.com/premium_photo-1682145381920-92fa3b4acf16?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UmVuZXdhYmxlJTIwRW5lcmd5JTIwSW52ZXN0bWVudHMlMjBQb3NpdGlvbiUyMEtlbnlhJTIwYXMlMjBhJTIwR3JlZW4lMjBMZWFkZXJpbiUyMGtlbnlhfGVufDB8fDB8fHww",
    category: "Standard Media",
  },
];

//WhyLenyasection

// Data for all opportunities
export const opportunitiesData = [
  {
    category: "Farming",
    title: "Smart Agriculture Tech Park",
    county: "Uasin Gishu",
    description:
      "Investment in an innovation hub for agri-tech startups focusing on precision farming and sustainable practices.",
    image:
      "https://plus.unsplash.com/premium_photo-1661762343339-817d600f7597?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U21hcnQlMjBBZ3JpY3VsdHVyZSUyMFRlY2glMjBQYXJrJTIwaW4lMjBrZW55YXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    category: "Farming",
    title: "Horticulture Export Processing Zone",
    county: "Naruku",
    description:
      "Developing advanced facilities for processing and packaging horticultural products for international markets.",
    image:
      "https://images.unsplash.com/photo-1669060354134-9ea583f3e6df?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SG9ydGljdWx0dXJlJTIwRXhwb3J0JTIwUHJvY2Vzc2luZyUyMFpvbmUlMjBuYXJ1a3UlMjBrZW55YXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    category: "Farming",
    title: "Smart Agriculture Tech Park",
    county: "Uasin Gishu",
    description:
      "Investment in an innovation hub for agri-tech startups focusing on precision farming and sustainable practices.",
    image:
      "https://plus.unsplash.com/premium_photo-1664304252735-94a13543db2d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U21hcnQlMjBBZ3JpY3VsdHVyZSUyMFRlY2glMjBQYXJrJTIwVWFzaW4lMjBHaXNodSUyMGtlbnlhfGVufDB8fDB8fHww",
  },
  {
    category: "Health",
    title: "Smart Health & Wellness Center",
    county: "Uasin Gishu",
    description:
      "Investment in a modern healthcare hub with advanced diagnostic facilities, telemedicine services, and wellness programs to improve community health.",
    image:
      "https://images.unsplash.com/photo-1638036380894-a444823e88d3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8U21hcnQlMjBIZWFsdGglMjAlMjYlMjBXZWxsbmVzcyUyMENlbnRlciUyMFVhc2luJTIwR2lzaHUlMjBrZW55YXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    category: "Sports",
    title: "Narok Sports Complex",
    county: "Narok",
    description:
      "A state-of-the-art sports complex featuring football pitches, athletics tracks, and indoor facilities to nurture local and international talent.",
    image:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?q=80&w=2070&auto=format&fit=crop",
  },
  {
    category: "Education",
    title: "Uasin Gishu Smart Learning Hub",
    county: "Uasin Gishu",
    description:
      "A modern education center equipped with digital classrooms, e-learning labs, and innovation spaces to enhance skills and research opportunities.",
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=2070&auto=format&fit=crop",
  },
];

export const categories = [
  "Health",
  "Education",
  "Immigration",
  "Farming",
  "County Government and Services",
  "Sports",
  "Industry",
  "Real Estate",
  "Finance",
  "Travel",
  "Technology",
  "Science",
  "Wild Life",
  "Entertainment and Art",
];

//Why

// Sample data for the content cards
export const allContent = [
  {
    id: 1,
    title: "Tourist Sector Sees Resurgence With New Conservation Initiatives",
    description:
      "Kenya’s tourism industry is experiencing renewed growth trajectory, buoyed by ambitious conservation and targeted marketing campaigns.",
    region: "coastregion",
    county: "Mombasa",
    category: "tourism",
    image:
      "https://images.unsplash.com/photo-1648510398515-c4a7bda2d544?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8VG91cmlzdCUyMFNlY3RvciUyMFNlZXMlMjBSZXN1cmdlbmNlJTIwV2l0aCUyME5ldyUyMENvbnNlcnZhdGlvbiUyMEluaXRpYXRpdmVza2VueWF8ZW58MHx8MHx8fDA%3D",
    time: "1 day ago",
  },
  {
    id: 2,
    title: "Urban Development Projects Boost Housing Market Across Cities",
    description:
      "Significant urban development projects are reshaping city skylines and providing housing options across Nairobi, Eldoret, and other major cities.",
    region: "nairobregion",
    county: "Nairobi",
    category: "business",
    image:
      "https://images.unsplash.com/photo-1582009015232-30bd941b6810?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8VXJiYW4lMjBEZXZlbG9wbWVudCUyMFByb2plY3RzJTIwQm9vc3QlMjBIb3VzaW5nJTIwTWFya2V0JTIwQWNyb3NzJTIwQ2l0aWVzJTIwa2VueWF8ZW58MHx8MHx8fDA%3D",
    time: "2 days ago",
  },
  {
    id: 3,
    title: "Agricultural Sector Adopts Smart Farming Technologies",
    description:
      "Farmers in the Rift Valley region are using modern tech to improve crop yields and increase efficiency.",
    region: "riftvalleyregion",
    county: "Nakuru",
    category: "agriculture",
    image:
      "https://images.unsplash.com/photo-1669060354309-1efb48f4164d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QWdyaWN1bHR1cmFsJTIwU2VjdG9yJTIwQWRvcHRzJTIwU21hcnQlMjBGYXJtaW5nJTIwVGVjaG5vbG9naWVzJTIwa2VueWF8ZW58MHx8MHx8fDA%3D",
    time: "3 hours ago",
  },
  {
    id: 4,
    title: "New Infrastructure Projects to Improve Transport Networks",
    description:
      "The government is upgrading roads and railways to facilitate trade and mobility in Northern Kenya.",
    region: "northernregion",
    county: "Garissa",
    category: "infrastructure",
    image:
      "https://images.unsplash.com/photo-1572707527837-c5eec0dd5e65?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TmV3JTIwSW5mcmFzdHJ1Y3R1cmUlMjBQcm9qZWN0cyUyMHRvJTIwSW1wcm92ZSUyMFRyYW5zcG9ydCUyME5ldHdvcmtzJTIwa2VueWF8ZW58MHx8MHx8fDA%3D",
    time: "4 hours ago",
  },
  {
    id: 5,
    title: "Educational Programs Expand Access in Lake Region",
    description:
      "Schools in Kisumu and Homa Bay are receiving support to improve quality education and student enrollment.",
    region: "lakeregion",
    county: "Kisumu",
    category: "education",
    image:
      "https://images.unsplash.com/photo-1522406483372-052247deae62?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8RWR1Y2F0aW9uYWwlMjBQcm9ncmFtcyUyMEV4cGFuZCUyMEFjY2VzcyUyMGluJTIwTGFrZSUyMFJlZ2lvbiUyMGtlbnlhfGVufDB8fDB8fHww",
    time: "1 day ago",
  },
  {
    id: 6,
    title: "Healthcare Initiatives Boost Medical Services in Mountain Region",
    description:
      "New hospitals and clinics in Meru and Nyeri are improving healthcare access for local communities.",
    region: "mountainregion",
    county: "Meru",
    category: "health",
    image:
      "https://images.unsplash.com/photo-1684748325694-7c3555deaba9?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8SGVhbHRoY2FyZSUyMEluaXRpYXRpdmVzJTIwQm9vc3QlMjBNZWRpY2FsJTIwU2VydmljZXMlMjBpbiUyME1vdW50YWluJTIwUmVnaW9uJTIwa2VueWF8ZW58MHx8MHx8fDA%3D",
    time: "6 hours ago",
  },
  {
    id: 7,
    title: "Kenya’s Economic Growth Shows Positive Trends in Nairobi",
    description:
      "Strategic investments in business and technology are driving economic growth in the capital.",
    region: "nairobregion",
    county: "Nairobi",
    category: "economy",
    image:
      "https://plus.unsplash.com/premium_photo-1670689708073-995104fd2e8d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8S2VueWElRTIlODAlOTlzJTIwRWNvbm9taWMlMjBHcm93dGglMjBTaG93cyUyMFBvc2l0aXZlJTIwVHJlbmRzJTIwaW4lMjBOYWlyb2JpJTIwa2VueWF8ZW58MHx8MHx8fDA%3D",
    time: "2 days ago",
  },
  {
    id: 8,
    title: "Tourism Campaigns Increase Visitors to Coast Region",
    description:
      "Targeted marketing and improved infrastructure are boosting tourist arrivals in Mombasa and Lamu.",
    region: "coastregion",
    county: "Lamu",
    category: "tourism",
    image:
      "https://images.unsplash.com/photo-1648878077179-229d7aa7c252?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VG91cmlzbSUyMENhbXBhaWducyUyMEluY3JlYXNlJTIwVmlzaXRvcnMlMjB0byUyMENvYXN0JTIwUmVnaW9ua2VueWF8ZW58MHx8MHx8fDA%3D",
    time: "1 day ago",
  },
  {
    id: 9,
    title: "Agricultural Export Markets Expand in Rift Valley",
    description:
      "Farmers in Uasin Gishu and Nakuru are exporting fresh produce to international markets.",
    region: "riftvalleyregion",
    county: "Uasin Gishu",
    category: "agriculture",
    image:
      "https://images.unsplash.com/photo-1749938505996-93a421dd09c0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8QWdyaWN1bHR1cmFsJTIwRXhwb3J0JTIwTWFya2V0cyUyMEV4cGFuZCUyMGluJTIwUmlmdCUyMFZhbGxleSUyMGtlbnlhfGVufDB8fDB8fHww",
    time: "5 hours ago",
  },
  {
    id: 10,
    title: "Technology Hubs Grow in Mountain Region",
    description:
      "New tech hubs and innovation centers in Nyeri and Tharaka-Nithi support startups and young entrepreneurs.",
    region: "mountainregion",
    county: "Nyeri",
    category: "technology",
    image:
      "https://images.unsplash.com/photo-1562910859-be83f1df7b56?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VGVjaG5vbG9neSUyMEh1YnMlMjBHcm93JTIwaW4lMjBNb3VudGFpbiUyMFJlZ2lvbiUyMGtlbnlhfGVufDB8fDB8fHww",
    time: "3 days ago",
  },
];

export const regionCountyData = {
  northernregion: ["Garissa", "Wajir", "Mandera", "Isiolo", "Marsabit"],
  coastregion: ["Mombasa", "Kwale", "Kilifi", "Tana River", "Lamu", "Taita"],
  lakeregion: ["Kisumu", "Homa Bay", "Migori", "Kisii", "Nyamira"],
  riftvalleyregion: [
    "Kakamega",
    "Vihiga",
    "Bungoma",
    "Busia",
    "Siaya",
    "Kisumu",
    "Uasin Gishu",
    "Elgeyo Marakwet",
    "Nandi",
    "Baringo",
    "Nakuru",
    "Narok",
    "Kajiado",
    "Kericho",
    "Bomet",
    "Nairobi",
  ],
  nairobregion: ["Nairobi"],
  mountainregion: [
    "Meru",
    "Tharaka-Nithi",
    "Embu",
    "Kitui",
    "Machakos",
    "Makueni",
    "Nyandarua",
    "Nyeri",
    "Kirinyaga",
    "Muranga",
    "Kiambu",
    "Laikipia",
  ],
};

//About US commitment

export const missionText =
  "Our mission is to empower individuals and businesses to make informed investment decisions in Kenya by providing comprehensive, reliable, and up-to-date information. We aim to be the most trusted resource for economic insights and investment guidance.";
export const visionText =
  "Our vision is to empower individuals and businesses to make informed investment decisions in Kenya by providing comprehensive, reliable, and up-to-date information. We aim to be the most trusted resource for economic insights and investment guidance.";
export const values = [
  {
    icon: "FiLock", // just icon name
    title: "Authenticity",
    description:
      "Providing verified and reliable information to build trust and ensure informed decisions.",
  },
  {
    icon: "FiUsers",
    title: "Community",
    description:
      "Fostering a network of investors, businesses, and policymakers for collaborative growth.",
  },
  {
    icon: "FiZap",
    title: "Innovation",
    description:
      "Continuously seeking new ways to present data and more opportunities effectively.",
  },
];

//FocusAreaSection

export const areas = [
  {
    icon: "FiBriefcase",
    title: "Business",
    description:
      "Navigate Kenya’s vibrant commercial sector with insights into startups, SMEs, and established enterprises.",
  },
  {
    icon: "FiBookOpen",
    title: "Education",
    description:
      "Explore investment in Kenya’s burgeoning education sector, from e-learning platforms to vocational training.",
  },
  {
    icon: "FiCpu",
    title: "Industry",
    description:
      "Discover opportunities in manufacturing, technology, infrastructure, and other key industrial segments.",
  },
  {
    icon: "FiMapPin",
    title: "Tourism",
    description:
      "Invest in Kenya’s world-renowned tourism industry, from eco-lodges to hospitality ventures and Everything.",
  },
  {
    icon: "FiTrendingUp",
    title: "News",
    description:
      "Stay informed with the latest economic news, market trends, and expert analysis affecting Kenya.",
  },
  {
    icon: "FiHeart",
    title: "Health",
    description:
      "Leverage our network to form strategic alliances and collaborate on high-impact projects across Kenya.",
  },
];

//Whyaprtner
// utils/Data.js

export const reasons = [
  {
    icon: "Building",
    title: "Verified Opportunities",
    description:
      "Benefit from our rigorous due diligence process that ensures authentic investment opportunities.",
  },
  {
    icon: "Users",
    title: "Community Support",
    description:
      "Join a thriving community of investors and experts, fostering collaboration and shared insights.",
  },
  {
    icon: "Bell",
    title: "Real-Time Updates",
    description:
      "Access the latest news and market intelligence directly from the source, ensuring you're always ahead.",
  },
];

//Regions
export const RegionsCardData = [
  {
    id: "northern",
    title: "Northern Region",
    description:
      "Vast, untamed landscapes define the Northern region. Home to diverse nomadic communities, unique wildlife, and a rich tapestry of cultural heritage.",
    image: NorthernRegionImage,
  },
  {
    id: "nairobi",
    title: "Nairobi Region",
    description:
      "Kenya's bustling capital, a hub of innovation, commerce, and culture. Discover diverse experiences, from urban exploration to wildlife encounters in the national park.",
    image: NairobiRegionImage,
  },
  {
    id: "riftvalley",
    title: "Rift Valley Region",
    description:
      "A geological marvel, home to stunning lakes, active volcanoes, and vast plains. A land of contrasts, from fertile farmlands to wildlife-rich national parks.",
    image: RiftValleyRegionImage,
  },
  {
    id: "lake",
    title: "Lake Region",
    description:
      "Centered around the magnificent Lake Victoria, this region thrives with fishing communities, vibrant markets, cultures influenced by the lake's bounty.",
    image: LakeRegionImage,
  },
  {
    id: "mountain",
    title: "Mountain Region",
    description:
      "Dominated by the iconic Mount Kenya, this region boasts lush highlands, fertile farmlands producing tea and coffee, and cool climates.",
    image: MountainRegionImage,
  },
  {
    id: "coast",
    title: "Coast Region",
    description:
      "Kenya's renowned coastline, featuring pristine beaches, historical Swahili towns, and marine life. A tropical paradise perfect for relaxation and adventure.",
    image: CoastRegionImage,
  },
];

//oppurnities

export const sectorData = [
  {
    image:
      "https://images.unsplash.com/photo-1594806038872-ff60b98e82c1?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGVhbHRoJTIwa2VueWF8ZW58MHx8MHx8fDA%3D",
    icon: FaHeartbeat,
    color: "text-blue-500",
    title: "Health & Wellness",
    description:
      "Increasing need for modern healthcare facilities, pharmaceutical distribution, and wellness services.",
    region: "Nairobi Region",
  },
  {
    image:
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: FaLeaf,
    color: "text-green-500",
    title: "Food & Agriculture",
    description:
      "Rich agricultural land, offering diverse opportunities in farming, processing, and value addition.",
    region: "Rift Valley Region",
  },
  {
    image:
      "https://images.unsplash.com/photo-1509395176047-4a66953fd231?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: FaSolarPanel,
    color: "text-cyan-500",
    title: "Cleantech & Greentech",
    description:
      "Growing demand for sustainable solutions including solar energy, waste management, and technologies.",
    region: "Nairobi Region",
  },
  {
    image:
      "https://images.unsplash.com/photo-1629326492776-af0a44b67277?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8RGVmZW5jZSUyMCUyNiUyMFNlY3VyaXR5JTIwbGVueWF8ZW58MHx8MHx8fDA%3D",
    icon: FaShieldAlt,
    color: "text-gray-500",
    title: "Defence & Security",
    description:
      "Strategic importance in the region, including opportunities for new technology, training, and equipment.",
    region: "Coast Region",
  },
  {
    image:
      "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: FaShoppingCart,
    color: "text-orange-500",
    title: "E-commerce & Retail",
    description:
      "A burgeoning online market, ripe for expansion in digital retail, logistics, and consumer goods.",
    region: "Nairobi Region",
  },
  {
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: FaBriefcase,
    color: "text-blue-500",
    title: "Business Services",
    description:
      "High demand for professional services including accounting, finance, legal, and human resources.",
    region: "Lake Region",
  },
  {
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: FaLaptopCode,
    color: "text-purple-500",
    title: "IT & Digital Services",
    description:
      "A rapidly expanding tech ecosystem, ideal for software development, fintech, and digital innovation.",
    region: "Mountain Region",
  },
  {
    image:
      "https://images.unsplash.com/photo-1561451518-5f852b883a50?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8TG9naXN0aWNzJTIwJTI2JTIwVHJhbnNwb3J0JTIwa2VueWF8ZW58MHx8MHx8fDA%3D",
    icon: FaTruck,
    color: "text-teal-500",
    title: "Logistics & Transport",
    description:
      "Kenya’s position as a regional hub offers extensive opportunities in supply chain logistics, and infrastructure.",
    region: "Mountain Region",
  },
  {
    image:
      "https://images.unsplash.com/photo-1509395176047-4a66953fd231?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: FaBolt,
    color: "text-yellow-500",
    title: "Energy Sector",
    description:
      "Significant potential in renewable energy, oil & gas exploration, and energy infrastructure.",
    region: "Rift Valley Region",
  },
  {
    image:
      "https://images.unsplash.com/photo-1532614338840-ab30cf10ed36?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: FaIndustry,
    color: "text-red-500",
    title: "Industrial Growth",
    description:
      "Expanding manufacturing base, promoting local production and export-oriented industries.",
    region: "Northern Region",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: FaHardHat,
    color: "text-indigo-500",
    title: "Engineering & Construction",
    description:
      "Demand for new infrastructure, creating demand for civil engineering, construction and materials.",
    region: "Rift Valley Region",
  },
  {
    image:
      "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: FaCity,
    color: "text-lime-500",
    title: "Smart Cities",
    description:
      "Development of urban centers with integrated technology for efficiency, sustainability, and quality of life.",
    region: "Lake Region",
  },
];

//KeyOppurtunities
export const KeyOppurtunitiesSections = [
  {
    title: "Legal Forms & Registration",
    cards: [
      {
        title: "Company Registration & Bookings",
        description:
          "Understand process, requirements, and legal obligations for registering a company in Kenya.",
          links: {
            "All Regions": "https://www.investmentkenya.com/company-registration", // fallback/default
            "Northern Region": "https://www.google.com/search?q=Northern+Region+company+registration+Kenya",
            "Nairobi Region": "https://www.google.com/search?q=Nairobi+Region+company+registration+Kenya",
            "Rift Valley Region": "https://www.google.com/search?q=Rift+Valley+Region+company+registration+Kenya",
            "Lake Region": "https://www.google.com/search?q=Lake+Region+company+registration+Kenya",
            "Mountain Region": "https://www.google.com/search?q=Mountain+Region+company+registration+Kenya",
            "Coast Region": "https://www.google.com/search?q=Coast+Region+company+registration+Kenya",
          },          
      },
      {
        title: "Business Permits & Licenses",
        description:
          "Understand process, requirements, and legal obligations for registering a company in Kenya.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
      {
        title: "Intellectual Property Rights",
        description:
          "Protect your innovations and brand with comprehensive information on patents, trademarks, copyrights.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
    ],
  },
  {
    title: "Taxation & Compliance",
    cards: [
      {
        title: "Corporate Tax",
        description:
          "Learn about corporate tax rates, compliance, and filing procedures for businesses.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
      {
        title: "Value Added Tax (VAT)",
        description:
          "Detailed information on VAT registration thresholds and reporting requirements in Kenya.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
      {
        title: "Payroll Taxes (PAYE)",
        description:
          "Understand PAYE and other payroll contributions, ensuring compliance with Kenyan law.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
    ],
  },
  {
    title: "Financing & Capital",
    cards: [
      {
        title: "Local Banks & Credit",
        description:
          "Detailed guide to banking, corporate accounts, and credit application procedures for businesses.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
      {
        title: "Venture Capital & PE",
        description:
          "Explore the private equity and venture capital landscape for startups and expanding businesses.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
      {
        title: "Government Funding",
        description:
          "Discover the government resources and funding opportunities available for SMEs and strategic projects.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
    ],
  },
  {
    title: "Investment Incentives",
    cards: [
      {
        title: "Special Economic Zones",
        description:
          "Explore the benefits and opportunities for businesses within the designated Special Economic Zones.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
      {
        title: "Investment Allowances",
        description:
          "Learn about various tax allowances and incentives designed to encourage investment in key sectors.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
      {
        title: "Export Promotion Schemes",
        description:
          "Discover programs and incentives designed to promote exports from Kenyan businesses and industries.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
    ],
  },
  {
    title: "Labor Laws & Employment",
    cards: [
      {
        title: "Employment Contracts",
        description:
          "Understand the legal requirements and best practices for drafting employment contracts in Kenya.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
      {
        title: "Minimum Wage & Benefits",
        description:
          "Details on minimum wage, mandatory government benefits, and employee welfare provisions.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
      {
        title: "Export Promotion Schemes",
        description:
          "Discover programs and incentives designed to promote exports from Kenyan businesses and industries.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
    ],
  },
  {
    title: "Research & Innovation",
    cards: [
      {
        title: "Market Research Reports",
        description:
          "Access to key market trends, consumer insights, and business viability studies.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
      {
        title: "Economic Outlook & Forecasts",
        description:
          "Stay informed with macroeconomic indicators, future trends, and expert predictions on the economy.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
      {
        title: "Innovation Ecosystem",
        description:
          "Explore Kenya’s vibrant innovation ecosystem and its support services for entrepreneurs.",
        links: {
          "All Regions": "/nairobi/company-registration", // default fallback
          "Northern Region": "/northern/company-registration",
          "Nairobi Region": "riftvalley/company-registration",
          "Rift Valley Region": "/riftvalley/company-registration",
          "Lake Region": "/kisumu/company-registration",
          "Mountain Region": "/mountain/company-registration",
          "Coast Region": "/mombasa/company-registration",
        },
      },
    ],
  },
];

//EducationPage

export const chartLabels = ["Primary", "Secondary", "TVET", "University"];

export const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    title: {
      display: true,
      text: "Enrollment Overview",
      font: { size: 18, weight: "bold" },
      color: "#1f2937",
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: "#4b5563", font: { size: 12 } },
    },
    y: {
      beginAtZero: true,
      grid: { borderDash: [5, 5], color: "#e5e7eb" },
      ticks: {
        color: "#4b5563",
        font: { size: 12 },
        callback: (value) =>
          value >= 1000000
            ? value / 1000000 + "M"
            : value >= 1000
            ? value / 1000 + "K"
            : value,
      },
    },
  },
};

// Enrollment data per region
export const enrollmentData = {
  "All Regions": [11000000, 9500000, 2500000, 1000000],
  "Nairobi Region": [3000000, 2500000, 500000, 200000],
  "Northern Region": [1200000, 1000000, 250000, 80000],
  "Rift Valley Region": [2000000, 1800000, 400000, 150000],
  "Lake Region": [800000, 700000, 150000, 50000],
  "Mountain Region": [1500000, 1200000, 300000, 100000],
  "Coast Region": [1000000, 900000, 200000, 80000],
};

// Stats per region
export const statsData = {
  "All Regions": [
    { title: "Literacy Rate", value: "85%", description: "Adult Literacy rate in the country.", icon: "📖" },
    { title: "Student Enrollment", value: "500K+", description: "Total students across all levels.", icon: "🧑‍🎓" },
    { title: "Institutions", value: "1.2K", description: "Primary & Secondary Education.", icon: "🏫" },
    { title: "Higher Education Grads", value: "50K/Yr", description: "Graduates annually.", icon: "🎓" },
  ],
  "Nairobi Region": [
    { title: "Literacy Rate", value: "92%", description: "Adult Literacy rate in Nairobi.", icon: "📖" },
    { title: "Student Enrollment", value: "120K+", description: "Students across all levels.", icon: "🧑‍🎓" },
    { title: "Institutions", value: "350", description: "Primary & Secondary Education.", icon: "🏫" },
    { title: "Higher Education Grads", value: "10K/Yr", description: "Graduates annually.", icon: "🎓" },
  ],
  "Northern Region": [
    { title: "Literacy Rate", value: "75%", description: "Adult Literacy rate in Northern Region.", icon: "📖" },
    { title: "Student Enrollment", value: "60K+", description: "Students across all levels.", icon: "🧑‍🎓" },
    { title: "Institutions", value: "200", description: "Primary & Secondary Education.", icon: "🏫" },
    { title: "Higher Education Grads", value: "5K/Yr", description: "Graduates annually.", icon: "🎓" },
  ],
};

//Education Cards

// Institutions data by region
export const institutionsData = {
  "Nairobi Region": [
    {
      image: "https://images.unsplash.com/photo-1720608594472-bc29045eef28?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UmlmdCUyMFZhbGxleSUyMFVuaXZlcnNpdHklMjBrZW55YXxlbnwwfHwwfHx8MA%3D%3D",
      name: "Technical University of Kenya",
      type: "Technical Uni",
      city: "Nairobi Region",
      description: "Specializes in technical and vocational training, bridging knowledge with industry needs.",
    },
  ],
  "Northern Region": [
    {
      image: "https://images.unsplash.com/photo-1635041151194-c7c41104e9b1?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D",
      name: "US Inter-National University",
      type: "International Uni",
      city: "Northern Region",
      description: "Provides American-style higher education with international student and global perspective.",
    },
  ],
  "Rift Valley Region": [
    {
      image: "https://images.unsplash.com/photo-1720608594472-bc29045eef28?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UmlmdCUyMFZhbGxleSUyMFVuaXZlcnNpdHklMjBLZW55YXxlbnwwfHwwfHx8MA%3D%3D",
      name: "Rift Valley University",
      type: "Public University",
      city: "Rift Valley Region",
      description: "Focuses on research and innovation in sciences and technology.",
    },
  ],
  "Lake Region": [
    {
      image: "https://plus.unsplash.com/premium_photo-1753795570752-aea0653f51b4?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TGFrZSUyMFJlZ2lvbiUyMENvbGxlZ2UlMjBrZW55YXxlbnwwfHwwfHx8MA%3D%3D",
      name: "Lake Region College",
      type: "Technical College",
      city: "Lake Region",
      description: "Offers vocational and technical programs for regional development.",
    },
  ],
  "Mountain Region": [
    {
      image: "https://images.unsplash.com/photo-1635821620693-b6863c79db72?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW91bnRhaW4lMjBjb2xsZWdlfGVufDB8fDB8fHww",
      name: "Mountain Institute",
      type: "Private University",
      city: "Mountain Region",
      description: "Known for agriculture and environmental studies.",
    },
  ],
  "Coast Region": [
    {
      image: "https://images.unsplash.com/photo-1708798505385-df046f092c49?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Q29hc3QlMjBVbml2ZXJzaXR5a2VueWF8ZW58MHx8MHx8fDA%3D",
      name: "Coast University",
      type: "Coast Region",
      city: "Mombasa",
      description: "Offers maritime and business programs, serving the coastal region.",
    },
  ],
};

export const initiatives = [
  {
    title: "Free Primary Education Program",
    description:
      "Introduced to provide universal access to primary schooling, significantly increasing enrollment rates across all counties. This initiative covers tuition fees and ensures every child has the opportunity to attend school, fostering a more literate population and laying the groundwork for future economic growth.",
  },
  {
    title: "Digital Literacy Project (DLP)",
    description:
      "A program aimed at integrating technology into the education system, providing digital devices to primary school students and training teachers on digital pedagogy. The goal is to equip students with essential ICT skills from an early age, preparing them for a technology-driven world.",
  },
  {
    title: "Technical and Vocational Education Training (TVETs) Expansion",
    description:
      "An initiative to promote and expand TVET institutions to provide students with practical skills and knowledge. This program is designed to bridge the gap between academic learning and industry demands, enhancing youth employability and contributing to national development.",
  },
  {
    title: "Higher Education Scholarship Fund",
    description:
      "A fund established to provide financial assistance to deserving students pursuing higher education. The scholarships are intended to reduce the financial burden on families and ensure that talented students, regardless of their socioeconomic background, can access quality university education.",
  },
  {
    title: "International Scholarships",
    description:
      "A program that sponsors top-performing students to study in prestigious universities abroad. This initiative aims to expose Kenyan students to global academic standards and bring back new knowledge and skills to contribute to the country's development.",
  },
];

//Hospital Page

// utils/Data.js

export const hospitalsData = {
  "Northern Region": [
    {
      image:
        "https://images.unsplash.com/photo-1625293098523-f5ee50d757f0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWFyc2FiaXQlMjBDb3VudHklMjBSZWZlcnJhbCUyMEhvc3BpdGFsJTIwa2VueWF8ZW58MHx8MHx8fDA%3D",
      title: "Marsabit County Referral Hospital",
      category: "Public",
      description:
        "A key public hospital in Northern Kenya providing essential healthcare services to the region.",
    },
  ],

  "Nairobi Region": [
    {
      image:
        "https://images.unsplash.com/photo-1625134673337-51946b49225a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Nairobi Hospital",
      category: "Private",
      description:
        "Specialized in cardiology, oncology, and advanced surgical care.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Kenyatta National Hospital",
      category: "Public",
      description:
        "The largest public hospital in Kenya and a center for medical training.",
    },
  ],

  "Rift Valley Region": [
    {
      image:
        "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Moi Teaching & Referral Hospital",
      category: "Public",
      description:
        "The main referral hospital in Rift Valley, serving millions across the region.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1581091012184-5c8a9b47a83e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Nakuru Level 5 Hospital",
      category: "Public",
      description:
        "A major public hospital offering specialized care in the Rift Valley.",
    },
  ],

  "Lake Region": [
    {
      image:
        "https://images.unsplash.com/photo-1600959907703-98c4370e2319?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Jaramogi Oginga Odinga Teaching & Referral Hospital",
      category: "Public",
      description:
        "The largest referral hospital in Kisumu and Western Kenya, also a teaching facility.",
    },
  ],

  "Mountain Region": [
    {
      image:
        "https://images.unsplash.com/photo-1606813902769-0b5c772e5d77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Mater Hospital Thika",
      category: "Private",
      description:
        "Faith-based hospital providing high-quality healthcare services in Central and Mountain Kenya.",
    },
  ],

  "Coast Region": [
    {
      image:
        "https://images.unsplash.com/photo-1612831662623-6725c8cf85bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Aga Khan Hospital Mombasa",
      category: "Private",
      description:
        "Provides comprehensive health services, with a strong reputation for maternity and pediatric care.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1631284921828-8acaa66cddd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Coast General Teaching & Referral Hospital",
      category: "Public",
      description:
        "The largest public referral hospital in Mombasa and Coastal Kenya.",
    },
  ],
};

//HealthData
export const developments = [
  {
    title: "New Telemedicine Initiative Launched in Rural Kenya",
    date: "Oct 18, 2024",
    description:
      "The Ministry of Health announced a new telemedicine program aiming to connect rural communities with specialized medical care, significantly reducing travel burden.",
  },
  {
    title: "Kenyatta National Hospital Acquires State-of-the-Art MRI Machine",
    date: "August 14, 2024",
    description:
      "KNH has upgraded its diagnostic capabilities with the new MRI machine, also enhancing precision in disease detection and treatment planning.",
  },
  {
    title: "Partnership to Boost Maternal and Child Health in Slums",
    date: "Oct 14, 2024",
    description:
      "A new collaboration between local NGOs and international partners aims to improve access to essential maternal and child health services in underserved urban areas.",
  },
  {
    title: "Innovations in Cancer Treatment Highlighted at Nairobi Conference",
    date: "July 18, 2024",
    description:
      "Medical experts gathered in Nairobi to discuss the latest breakthroughs in cancer therapies, focusing on personalized medicine and early detection methods.",
  },
  {
    title: "Ministry of Health Launches National Vaccination Campaign",
    date: "Oct 18, 2024",
    description:
      "The nationwide campaign is underway to increase immunization rates against preventable diseases, targeting all age groups across Kenya.",
  },
  {
    title: "Success Story: Community Health Workers Transforming Local Care",
    date: "Oct 30, 2024",
    description:
      "Stories emerge of dedicated community health workers making significant impacts in primary healthcare delivery, especially in remote areas of Kenya.",
  },
];

export const futureDevelopments = [
  {
    title: "Digital Health Transformation",
    description: "Implementing advanced telemedicine platforms and electronic health records to improve accessibility and efficiency across all healthcare facilities in Kenya."
  },
  {
    title: "Infrastructure Expansion",
    description: "Investing in the construction of new regional hospitals and upgrading existing medical centers to enhance capacity and specialized service delivery."
  },
  {
    title: "Preventive Care Initiatives",
    description: "Launching nationwide campaigns focused on disease prevention, health education, and promotion of healthy lifestyles to reduce the burden of chronic illnesses."
  },
  {
    title: "Medical Research & Innovation",
    description: "Fostering a culture of research and innovation through funding and partnerships to develop local solutions for pressing health challenges and improve patient outcomes."
  },
  {
    title: "Access to Affordable Medicines",
    description: "Expanding pharmaceutical manufacturing, improving distribution systems, and supporting local innovation to make medicines and treatments affordable for every Kenyan."
  },
  {
    title: "Workforce Development",
    description: "Strengthening the skills and capacity of healthcare professionals through training, mentorship, and modern curriculum updates to ensure quality care delivery across counties."
  },
];

//Agriculture

export const Agriculturehighlights = [
  {
    category: "Market Size",
    value: "$15 Billion+",
    description: "Estimated annual value of agricultural production."
  },
  {
    category: "Growth Rate",
    value: "4.5%",
    description: "Projected 5.3% GDP growth in 2024."
  },
  {
    category: "Key Exports",
    value: "Tea ,Coffee",
    description: "Dominant agricultural exports from Kenya"
  },
  {
    category: "Land Under Cultivation",
    value: "8 M Acers",
    description: "Arable Land available for farming activities"
  },
];
export const opportunityData = [
  {
    title: "Investment Process and Requirements",
    description: "The agriculture sector in Nakuru County is experiencing significant growth driven by increasing demand for high-value crops, dairy products, and poultry. Key trends include adoption of modern farming techniques like greenhouse and precision irrigation techniques, and increased investment in post-harvest processing facilities. Organic farming is also gaining traction, offering premium market opportunities.",
    imageUrl: "https://images.unsplash.com/photo-1561451518-165c4648554f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fEludmVzdG1lbnQlMjBQcm9jZXNzJTIwYW5kJTIwUmVxdWlyZW1lbnRzJTIwaW4lMjBhZ3JpY3VsdHVyZSUyMGtlbnlhJTIwODAwKjQwMCUyMHNpemV8ZW58MHx8MHx8fDA%3D"
  },
  {
    title: "Investment Process and Requirements",
    description: "The Kenyan government, through the Ministry of Agriculture, Livestock, Fisheries and Cooperatives, has implemented several policies to aid and investment. These include tax holidays for agri-processing firms, duty exemptions on imported agricultural machinery, and provision of research and development grants. Special economic zones (SEZs) are also being established, offering incentives for these groups.",
    imageUrl: "https://plus.unsplash.com/premium_photo-1723809777196-58d795664f7c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTZ8fGJ1c2luZXNzJTIwbWVldGluZ3MlMjBpbiUyMGtlbnlhfGVufDB8fDB8fHww"
  },
  {
    title: "Investment Process and Requirements",
    description: "Investing in Nakuru's agriculture sector involves several steps, starting with business registration with the Registrar of Companies, obtaining necessary licenses from the relevant authorities, and complying with land use and environmental regulations. For guidance, detailed guidelines are available from the Kenya Investment Authority (KIA).",
    imageUrl: "https://images.unsplash.com/photo-1675756261486-09bd1e0f6c8a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGludmVzdG1lbnRzJTIwaW4lMjBrZW55YSUyMDgwMCo0MDAlMjBzaXplfGVufDB8MHwwfHx8Mg%3D%3D"
  },
  {
    title: "Investment Process and Requirements",
    description: "Nakuru County boasts numerous agricultural success stories. For instance, 'Green Harvest Farms' saw a 300% increase in yield after adopting greenhouse technology and hydroponics systems. The 'Lakeview Dairy Cooperative', a cooperative run by local farmers, witnessed a 50% increase in milk production in just one year with private investment, now supplying milk products across the region and creating over 500 jobs.",
    imageUrl: "https://images.unsplash.com/photo-1685023620523-9c726f2c499b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGFncmljdWx0dXJlaW4lMjBrZW55YSUyMDgwMCo0MDAlMjBzaXplfGVufDB8MHwwfHx8Mg%3D%3D"
  }
];

//Tourism
export const culturalData = [
  {
    category: "From majestic mountains to serene coastlines, Kenya offers unparalleled adventure for every explorer. Uncover hidden gems and create unforgettable memories.",
    title: "Safari Expeditions",
    description: "Embark on an epic safari to witness the Big Five in their natural habitat.",
    imageUrl: "https://images.unsplash.com/photo-1709403229285-35ed7d88a79b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FmYXJpJTIwZXhwZWRpdGlvbnMlMjBrZW55YXxlbnwwfDB8MHx8fDI%3D"
  },
  {
    category: "From majestic mountains to serene coastlines, Kenya offers unparalleled adventure for every explorer. Uncover hidden gems and create unforgettable memories.",
    title: "Mount Kenya Trekking",
    description: "Conquer Africa's second-highest peak and enjoy breathtaking views.",
    imageUrl: "https://images.unsplash.com/photo-1659379689922-74f78efb2625?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TW91bnQlMjBLZW55YSUyMFRyZWtraW5nfGVufDB8MHwwfHx8Mg%3D%3D"
  },
  {
    category: "From majestic mountains to serene coastlines, Kenya offers unparalleled adventure for every explorer. Uncover hidden gems and create unforgettable memories.",
    title: "Diani Beach & Watersports",
    description: "Relax on pristine white sands or dive into exhilarating ocean adventures.",
    imageUrl: "https://images.unsplash.com/photo-1673609497646-4026c212fcdc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RGlhbmklMjBCZWFjaCUyMCUyNiUyMFdhdGVyc3BvcnRzfGVufDB8MHwwfHx8Mg%3D%3D"
  },
  {
    category: "From majestic mountains to serene coastlines, Kenya offers unparalleled adventure for every explorer. Uncover hidden gems and create unforgettable memories.",
    title: "Great Rift Valley Exploration",
    description: "Discover the geological marvels and diverse landscapes of the Rift Valley.",
    imageUrl: "https://images.unsplash.com/photo-1535338881181-3646e5ab2ee2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8R3JlYXQlMjBSaWZ0JTIwVmFsbGV5JTIwRXhwbG9yYXRpb258ZW58MHwwfDB8fHwy"
  },
  {
    category: "Immerse yourself in the diverse cultural tapestry of Kenya, where ancient customs meet modern artistry. Discover the heart and soul of its people.",
    title: "Swahili Heritage",
    description: "Explore the ancient coastal towns and rich Islamic influences of the Swahili.",
    imageUrl: "https://images.unsplash.com/photo-1682681611078-2ba8a6f6e0fa?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8U3dhaGlsaSUyMEhlcml0YWdlfGVufDB8MHwwfHx8Mg%3D%3D"
  },
  {
    category: "Immerse yourself in the diverse cultural tapestry of Kenya, where ancient customs meet modern artistry. Discover the heart and soul of its people.",
    title: "Kenyan Festivals",
    description: "Join the celebrations, experiencing the vibrant music, dance, and food of local festivals.",
    imageUrl: "https://images.unsplash.com/photo-1639198619528-e824d5a2f4ba?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8S2VueWFuJTIwRmVzdGl2YWxzfGVufDB8MHwwfHx8Mg%3D%3D"
  },
  {
    category: "Immerse yourself in the diverse cultural tapestry of Kenya, where ancient customs meet modern artistry. Discover the heart and soul of its people.",
    title: "Music and Dance",
    description: "Feel the rhythm of Kenya through its diverse musical styles and energetic dance forms.",
    imageUrl: "https://images.unsplash.com/photo-1714738045959-3bd0634bdce2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fE11c2ljJTIwYW5kJTIwRGFuY2UlMjBrZW55YXxlbnwwfDB8MHx8fDI%3D"
  },
  {
    category: "Immerse yourself in the diverse cultural tapestry of Kenya, where ancient customs meet modern artistry. Discover the heart and soul of its people.",
    title: "Traditional Art & Crafts",
    description: "Discover exquisite hand-made crafts, from intricate carvings to colorful beadwork.",
    imageUrl: "https://images.unsplash.com/photo-1624791469834-9a0f742f78e5?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8VHJhZGl0aW9uYWwlMjBBcnQlMjAlMjYlMjBDcmFmdHMlMjBrZW55YXxlbnwwfDB8MHx8fDI%3D"
  },
  {
    category: "Experience Kenya's lively entertainment scene and celebrate its passion for sports, from local matches to world-class events and athletic achievements.",
    title: "Nairobi's Nightlife",
    description: "Discover the bustling clubs, bars, and live music venues of the capital.",
    imageUrl: "https://images.unsplash.com/photo-1688871989206-6837d08cb690?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TmFpcm9iaSdzJTIwTmlnaHRsaWZlfGVufDB8MHwwfHx8Mg%3D%3D"
  },
  {
    category: "Experience Kenya's lively entertainment scene and celebrate its passion for sports, from local matches to world-class events and athletic achievements.",
    title: "Coastal Festivals",
    description: "Immerse yourself in the unique cultural festivals along the Kenyan coast.",
    imageUrl: "https://images.unsplash.com/photo-1709823760485-60b1898704c5?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q29hc3RhbCUyMEZlc3RpdmFscyUyMGtlbnlhfGVufDB8MHwwfHx8Mg%3D%3D"
  },
  {
    category: "Experience Kenya's lively entertainment scene and celebrate its passion for sports, from local matches to world-class events and athletic achievements.",
    title: "Marathon Heritage",
    description: "Experience Kenya's legendary long-distance runners and their incredible achievements.",
    imageUrl: "https://images.unsplash.com/photo-1550344532-c8d65ad8c477?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TWFyYXRob24lMjBIZXJpdGFnZSUyMGtlbnlhfGVufDB8MHwwfHx8Mg%3D%3D"
  },
  {
    category: "Experience Kenya's lively entertainment scene and celebrate its passion for sports, from local matches to world-class events and athletic achievements.",
    title: "Football Passion",
    description: "Join in the fervent support for local and national football teams.",
    imageUrl: "https://images.unsplash.com/photo-1626455846248-dd5876dd64f1?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Rm9vdGJhbGwlMjBQYXNzaW9uJTIwa2VueWF8ZW58MHwwfDB8fHwy"
  }
];

export const faqData = [
  {
    question: "What are the visa requirements for visiting Kenya?",
    answer: "Most visitors to Kenya require an e-visa, which can be obtained online before travel. The requirements vary based on your country of origin, so it's best to check the official e-visa portal for specific details.",
  },
  {
    question: "How can I obtain a residency permit in Kenya?",
    answer: "Residency permits are issued by the Directorate of Immigration Services. The process and requirements depend on the category of residency you are applying for, such as employment, investment, or family ties.",
  },
  {
    question: "What is the cost of living like in Kenya?",
    answer: "The cost of living varies significantly between urban and rural areas. Major cities like Nairobi can be expensive, but overall, it's generally lower than in many Western countries, particularly for food and transportation.",
  },
  {
    question: "What are the healthcare options available?",
    answer: "Kenya has a mix of public and private healthcare facilities. Private hospitals, especially in major cities, offer high-quality care with modern facilities. Health insurance is highly recommended for all residents and visitors.",
  }
];

//GovernmentServices
export const Govservices = [
  {
    category: "Digitilization",
    title: "E-Citizen Services Expansion",
    description: "Access various government services online, streamlining processes for the Garissa residents.",
    imageUrl: "https://images.unsplash.com/photo-1742302053340-b503a08f138d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RGlnaXRpbGl6YXRpb24lMjBFJTIwQ2l0aXplbiUyMFNlcnZpY2VzJTIwRXhwYW5zaW9uJTIwa2VueWF8ZW58MHwwfDB8fHwy"
  },
  {
    category: "Health",
    title: "Special Public Health Programs",
    description: "New health initiatives focusing on maternal care and child vaccination launched across the county.",
    imageUrl: "https://images.unsplash.com/photo-1666886573553-6548db92db79?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8SGVhbHRoJTIwU3BlY2lhbCUyMFB1YmxpYyUyMEhlYWx0aCUyMFByb2dyYW1zJTIwa2VueWF8ZW58MHwwfDB8fHwy"
  },
  {
    category: "Community",
    title: "Community Development Projects",
    description: "Funding allocated for sustainable community projects, enhancing local infrastructure and livelihoods.",
    imageUrl: "https://images.unsplash.com/photo-1667644125871-28dc320652e7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Q29tbXVuaXR5JTIwRGV2ZWxvcG1lbnQlMjBQcm9qZWN0cyUyMGtlbnlhfGVufDB8MHwwfHx8Mg%3D%3D"
  },
  {
    category: "Infrastructure",
    title: "Roads & County Infrastructure Projects",
    description: "Investments in roads, water, and market infrastructure to boost connectivity and cut transport costs.",
    imageUrl: "https://images.unsplash.com/photo-1738574138187-ae52275c61c0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8SW5mcmFzdHJ1Y3R1cmUlMjBSb2FkcyUyMCUyNiUyMENvdW50eSUyMEluZnJhc3RydWN0dXJlJTIwUHJvamVjdHMlMjBrZW55YXxlbnwwfDB8MHx8fDI%3D"
  },
  {
    category: "Social Protection",
    title: "Cash Transfer & Social Safety Nets",
    description: "Cash transfers, pensions, and food aid to support vulnerable households and reduce the poverty.",
    imageUrl: "https://images.unsplash.com/photo-1655720360377-b97f6715e1ae?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8U29jaWFsJTIwUHJvdGVjdGlvbiUyMENhc2glMjBUcmFuc2ZlciUyMCUyNiUyMFNvY2lhbCUyMFNhZmV0eSUyME5ldHMlMjBrZW55YXxlbnwwfDB8MHx8fDI%3D"
  },
  {
    category: "Agriculture",
    title: "Agricultural Support & Extension Services",
    description: "Subsidies, training, and market support to help the farmers and boost productivity as well as incomes.",
    imageUrl: "https://images.unsplash.com/photo-1706645740814-528e6687e20d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JpY3VsdHVyYWwlMjBTdXBwb3J0JTIwJTI2JTIwRXh0ZW5zaW9uJTIwU2VydmljZXNrZW55YXxlbnwwfDB8MHx8fDI%3D"
  }
];

export const categoriesData = [
  {
    title: "Business Registration & Setup",
    items: [
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm4-12.5a.5.5 0 100-1 .5.5 0 000 1zM11 9h2v8h-2V9zm-4 0h2v8H7V9zm8 0h2v8h-2V9z"></path>
          </svg>
        ),
        title: "Company Incorporation",
        description: "Register your company quickly and efficiently online."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Business Permits & Licenses",
        description: "Access all necessary permits for legal operation."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Tax Registration (PIN/VAT)",
        description: "Guidance on obtaining your Personal Identification Number."
      }
    ]
  },
  {
    title: "Land & Property Services",
    items: [
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Land Title Acquisition",
        description: "Assistance with securing land titles and ownership verification."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Property Zoning Information",
        description: "Access zoning regulations for industrial, commercial, and residential use."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Construction Permits",
        description: "Obtain permits for new construction or development projects."
      }
    ]
  },
  {
    title: "Investment Facilitation",
    items: [
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Investor Handholding Services",
        description: "Personalized guidance from project inception to operational launch."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Sector-Specific Opportunities",
        description: "Insights into high-growth sectors aligned with government priorities."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Dispute Resolution Mechanisms",
        description: "Fair and efficient processes for resolving business disputes."
      }
    ]
  },
  {
    title: "Regional & Local Support",
    items: [
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "County-Specific Incentives",
        description: "Explore unique investment incentives offered by various counties."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Local Workforce Development",
        description: "Connect with local talent pools and training programs."
      },
      {
        icon: (
          <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-4a.5.5 0 100-1 .5.5 0 000 1zm-2.5-1a.5.5 0 100-1 .5.5 0 000 1zM12 11h2v8h-2V11zm-4 0h2v8H8V11z"></path>
          </svg>
        ),
        title: "Infrastructure Development Plans",
        description: "Information on regional infrastructure projects impacting your investment."
      }
    ]
  }
];