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
  HiOutlineDocumentText,
  HiOutlineUsers,
  HiOutlineViewGrid as LayoutDashboard,
  HiOutlineNewspaper as Newspaper,
  HiOutlineLightningBolt as Rocket,
  HiOutlineCog as CogIcon,
  HiOutlineNewspaper as NewsIcon,
  HiOutlineLightningBolt as PromotionIcon,
  HiOutlineCurrencyDollar as DollarSign,
  HiOutlineBriefcase as Briefcase,
  HiOutlineDocumentText as FileText,
} from "react-icons/hi";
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
  FaRocket,
  FaDollarSign,
  FaBuilding,
  FaFileAlt,
  FaBalanceScale,
  FaLandmark,
  FaMapMarkedAlt,
  FaHandshake,
  FaChartLine,
  FaGavel,
  FaGift,
  FaUsers,
  FaRoad,
} from "react-icons/fa";
import { FiUpload } from "react-icons/fi";
import { MdHeadset, MdFlashOn } from "react-icons/md";
import { BsBook } from "react-icons/bs";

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
  primary: "#006400", // Green (main)
  dark: "#000000", // Black
  light: "#FFFFFF", // White
  red: "#BB2025", // Red
  gold: "#D4AF37", // Gold (for highlights/premium branding)
  hover: "hover:text-[#006400]", // hover pe green
  ring: "focus:ring-[#006400]", // input focus ring green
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
export const kenyaRegions = {
  // 🇰🇪 The 47 Kenyan Counties grouped into 8 common geographic/economic regions.
  "Coast Region": [
      "Mombasa", "Kwale", "Kilifi", "Tana River", "Lamu", "Taita/Taveta"
  ],
  "North Eastern Region": [
      "Garissa", "Wajir", "Mandera"
  ],
  "Eastern Region": [
      "Isiolo", "Marsabit", "Meru", "Tharaka-Nithi", "Embu", "Kitui", "Machakos", "Makueni"
  ],
  "Central Region": [
      "Nyandarua", "Nyeri", "Kirinyaga", "Murang'a", "Kiambu"
  ],
  "Rift Valley Region": [
      "Turkana", "West Pokot", "Samburu", "Trans Nzoia", "Uasin Gishu", 
      "Elgeyo/Marakwet", "Nandi", "Baringo", "Laikipia", "Nakuru", 
      "Narok", "Kajiado", "Kericho", "Bomet"
  ],
  "Western Region": [
      "Kakamega", "Vihiga", "Bungoma", "Busia"
  ],
  "Nyanza Region": [
      "Siaya", "Kisumu", "Homa Bay", "Migori", "Kisii", "Nyamira"
  ],
  "Nairobi Region": [
      "Nairobi"
  ],
};

export const REGION_DISPLAY_NAMES = {
  northernregion: "Northern Region",
  coastregion: "Coast Region",
  lakeregion: "Lake Region",
  riftvalleyregion: "Rift Valley Region",
  nairobregion: "Nairobi Region",
  mountainregion: "Mountain Region",
};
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
      "Fertile lands and diverse climates offer vast opportunities in farming, agro-processing, export.",
    to: "/agriculture", // 👈 link added
  },
  {
    icon: FaStethoscope,
    title: "Health",
    description:
      "A hub for innovation with better hospitals, developed machinery and advance treatments",
    to: "/health", // 👈 link added
  },
  {
    icon: FaPlane,
    title: "Tourism",
    description:
      "Fertile lands and diverse climates offer vast opportunities in farming, agro-processing, export.",
    to: "/tourism", // 👈 link added
  },
  {
    icon: FaGraduationCap,
    title: "Education",
    description:
      "Introduced to provide universal access to primary schooling, significantly increasing enrollment rates across all counties",
    to: "/education", // 👈 link added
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
    region: "Rift Valley Region",
    description:
      "Investment in an innovation hub for agri-tech startups focusing on precision farming and sustainable practices.",
    image:
      "https://plus.unsplash.com/premium_photo-1661762343339-817d600f7597?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U21hcnQlMjBBZ3JpY3VsdHVyZSUyMFRlY2glMjBQYXJrJTIwaW4lMjBrZW55YXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    category: "Farming",
    title: "Horticulture Export Processing Zone",
    region: "Lake Region",
    description:
      "Developing advanced facilities for processing and packaging horticultural products for international markets.",
    image:
      "https://images.unsplash.com/photo-1669060354134-9ea583f3e6df?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SG9ydGljdWx0dXJlJTIwRXhwb3J0JTIwUHJvY2Vzc2luZyUyMFpvbmUlMjBuYXJ1a3UlMjBrZW55YXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    category: "Farming",
    title: "Smart Agriculture Tech Park",
    region: "Rift Valley Region",
    description:
      "Investment in an innovation hub for agri-tech startups focusing on precision farming and sustainable practices.",
    image:
      "https://plus.unsplash.com/premium_photo-1664304252735-94a13543db2d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U21hcnQlMjBBZ3JpY3VsdHVyZSUyMFRlY2glMjBQYXJrJTIwVWFzaW4lMjBHaXNodSUyMGtlbnlhfGVufDB8fDB8fHww",
  },
  {
    category: "Health",
    title: "Smart Health & Wellness Center",
    region: "Rift Valley Region",
    description:
      "Investment in a modern healthcare hub with advanced diagnostic facilities, telemedicine services, and wellness programs to improve community health.",
    image:
      "https://images.unsplash.com/photo-1638036380894-a444823e88d3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8U21hcnQlMjBIZWFsdGglMjAlMjYlMjBXZWxsbmVzcyUyMENlbnRlciUyMFVhc2luJTIwR2lzaHUlMjBrZW55YXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    category: "Sports",
    title: "Narok Sports Complex",
    region: "Rift Valley Region",
    description:
      "A state-of-the-art sports complex featuring football pitches, athletics tracks, and indoor facilities to nurture local and international talent.",
    image:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?q=80&w=2070&auto=format&fit=crop",
  },
  {
    category: "Education",
    title: "Uasin Gishu Smart Learning Hub",
    region: "Rift Valley Region",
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
    link: "/opportunities",
  },
  {
    icon: "FiBookOpen",
    title: "Education",
    description:
      "Explore investment in Kenya’s burgeoning education sector, from e-learning platforms to vocational training.",
    link: "/education",
  },
  {
    icon: "FiCpu",
    title: "Tourism",
    description:
      "Discover opportunities in manufacturing, technology, infrastructure, and other key industrial segments.",
    link: "/tourism",
  },
  {
    icon: "FiMapPin",
    title: "Agriculture",
    description:
      "Invest in Kenya’s world-renowned Agriculture industry, from eco-lodges to hospitality ventures and Everything.",
    link: "/agriculture",
  },
  {
    icon: "FiTrendingUp",
    title: "News",
    description:
      "Stay informed with the latest economic news, market trends, and expert analysis affecting Kenya.",
    link: "/live-news",
  },
  {
    icon: "FiHeart",
    title: "Health",
    description:
      "Leverage our network to form strategic alliances and collaborate on high-impact projects across Kenya.",
    link: "/health",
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
    longTitle: "Driving Growth in Northern Kenya",
    description:
      "Vast, untamed landscapes define the Northern region. Home to diverse nomadic communities, unique wildlife, and a rich tapestry of cultural heritage.",
    descriptionLong:
      "The Northern Region of Kenya represents resilience and tradition. It is a vast expanse of semi-arid land where communities have thrived for centuries through pastoralism, trade, and cross-border interactions. Rich in culture and blessed with untapped resources such as renewable energy and tourism opportunities, the Northern Region is poised to become a strategic growth hub in the future.",
    image: NorthernRegionImage,
    counties: [
      {
        name: "Garissa",
        description:
          "Garissa County is a vital economic hub in Northeastern Kenya, known for its livestock trade, agricultural potential along The Tana River, and emerging opportunities in renewable energy and eco-tourism.",
        image:
          "https://images.unsplash.com/photo-1578032311404-88f9e8e5c958?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Development",
                title: "Garissa Water Project Transforms Lives",
                description:
                  "A new government initiative to provide clean water to remote areas of Garissa has improved living conditions and health.",
                image:
                  "https://images.unsplash.com/photo-1542472719-fd6d71b3cc35?w=400&auto=format&fit=crop&q=80&crop=faces", // Reading newspaper
              },
              {
                category: "Education",
                title: "Education Milestones Achieved",
                description:
                  "Garissa County records highest enrollment rates in primary schools, pushing towards 100% literacy target.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces", // School children outdoors
              },
              {
                category: "Economy",
                title: "Economic Growth in Livestock Sector",
                description:
                  "Local farmers benefit from the new export markets for both livestock and boosting regional economy.",
                image:
                  "https://images.unsplash.com/photo-1582236966601-382946c98694?w=400&auto=format&fit=crop&q=80&crop=faces", // Fish drying/market
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Digitilization",
                title: "E-Citizen Services Expansion",
                description:
                  "Access various government services online, streamlining processes for the Garissa residents.",
                image:
                  "https://images.unsplash.com/photo-1521295914565-d064af9235e2?w=400&auto=format&fit=crop&q=80&crop=faces", // People signing forms/voting
              },
              {
                category: "Health",
                title: "Special Public Health Programs",
                description:
                  "New health initiatives focusing on maternal care and child vaccination launched across the county.",
                image:
                  "https://images.unsplash.com/photo-1542884784-fa6d7c711a76?w=400&auto=format&fit=crop&q=80&crop=faces", // Doctor/Nurse portrait
              },
              {
                category: "Community",
                title: "Community Development Projects",
                description:
                  "Funding allocated for sustainable community projects, enhancing local infrastructure and livelihoods.",
                image:
                  "https://images.unsplash.com/photo-1596200213123-080c8a8167f1?w=400&auto=format&fit=crop&q=80&crop=faces", // African village illustration/drawing
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Finance",
                title: "Micro-Business Support Fund",
                description:
                  "Small loans and grants available for local businesses to stimulate local economies.",
                image:
                  "https://images.unsplash.com/photo-1556742502-ec7c9a6331a1?w=400&auto=format&fit=crop&q=80&crop=faces", // People in a busy market
              },
              {
                category: "Agriculture",
                title: "Agribusiness Ventures Opportunities",
                description:
                  "Investment opportunities in modern irrigation and value addition, particularly in agricultural produce.",
                image:
                  "https://images.unsplash.com/photo-1502482393282-e56598e35ef7?w=400&auto=format&fit=crop&q=80&crop=faces", // Aerial view of fields/irrigation
              },
              {
                category: "Community",
                title: "Community Development Projects",
                description:
                  "Attracting investment for infrastructure, energy, and value-adding industries.",
                image:
                  "https://images.unsplash.com/photo-1563212624-9c5952f46849?w=400&auto=format&fit=crop&q=80&crop=faces", // Construction site/infrastructure
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Tech",
                title: "Bridging the Digital Divide",
                description:
                  "Initiatives to expand internet access and digital literacy across the county, fostering technological growth.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces", // Server room/data center
              },
              {
                category: "Tech",
                title: "Alliance Tech Hub Opening",
                description:
                  "A new innovation hub offering co-working spaces and mentorship for tech entrepreneurs in Garissa.",
                image:
                  "https://images.unsplash.com/photo-1552581234-26160f608093?w=400&auto=format&fit=crop&q=80&crop=faces", // People collaborating at computers
              },
              {
                category: "Finance",
                title: "Mobile Payment Ecosystem",
                description:
                  "Enhancing financial inclusion through widespread adoption of mobile banking and digital payment platforms.",
                image:
                  "https://images.unsplash.com/photo-1627885474661-399587115867?w=400&auto=format&fit=crop&q=80&crop=faces", // Abstract mobile payment graphic
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Textile",
                title: "Textile Production Expansion",
                description:
                  "Local textile manufacturers are increasing capacity, driving job creation in the area.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces", // Fabric/Textile factory
              },
              {
                category: "Agribusiness",
                title: "Food Processing Investments",
                description:
                  "New ventures in processing local livestock and agricultural produce for regional markets.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces", // Food processing facility
              },
              {
                category: "Energy",
                title: "Renewable Energy Manufacturing",
                description:
                  "Garissa encourages growth in high-value manufacturing and assembly companies.",
                image:
                  "https://images.unsplash.com/photo-1532467411038-55b560b48450?w=400&auto=format&fit=crop&q=80&crop=faces", // Green glowing circuit board
              },
            ],
          },
          {
            title: "Education in Garissa",
            items: [
              {
                category: "Higher Education",
                title: "New University Programs",
                description:
                  "Garissa University expands its offerings with new degree and diploma programs to meet regional needs.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces", // Students in a lecture hall
              },
              {
                category: "Technology",
                title: "Digital Learning Initiatives",
                description:
                  "Schools integrate digital tools and e-learning platforms to enhance remote and in-class instruction.",
                image:
                  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&auto=format&fit=crop&q=80&crop=faces", // Empty modern classroom
              },
              {
                category: "Skills",
                title: "Renewable Energy Training Center",
                description:
                  "Empowering youth with the technical skills needed for the growing renewable energy industry.",
                image:
                  "https://images.unsplash.com/photo-1541829070744-ce3f56282367?w=400&auto=format&fit=crop&q=80&crop=faces", // People working on solar panels
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Hospitals",
                title: "State-of-the-Art Diagnostics",
                description:
                  "Programs to install advanced medical diagnostic equipment at Garissa Referral Hospital.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces", // Advanced medical equipment
              },
              {
                category: "Clinics",
                title: "More Rural Health Outreach",
                description:
                  "Mobile clinics and outreach teams ensuring health services reach every corner of the county.",
                image:
                  "https://images.unsplash.com/photo-1559839914-1cb9d0607996?w=400&auto=format&fit=crop&q=80&crop=faces", // Healthcare workers with patient/community
              },
              {
                category: "Prevention",
                title: "Protecting Health Initiatives",
                description:
                  "A county-wide campaign focusing on hygiene, disease prevention, and healthy lifestyle choices.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces", // Parent with child/handwashing
              },
            ],
          },
        ],
      },
      // --- WAJIR (FULLY POPULATED) ---
      {
        name: "Wajir",
        description:
          "Wajir County boasts significant livestock resources and a growing interest in exploiting its mineral potential. The county is characterized by its landscape and rich pastoralist traditions.",
        image:
          "https://images.unsplash.com/photo-1754249575614-40e79383434d?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Economy",
                title: "New Livestock Export Route Operational",
                description:
                  "Wajir farmers benefit from a new, faster route to regional export markets, boosting the local economy.",
                image:
                  "https://images.unsplash.com/photo-1627799182399-548483f39d15?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Development",
                title: "Borehole Drilling Project Completed",
                description:
                  "The completion of 10 new boreholes provides stable water access to pastoral communities.",
                image:
                  "https://images.unsplash.com/photo-1633555513813-f94d0c1e8784?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Culture",
                title: "Wajir Cultural Festival Draws Crowds",
                description:
                  "Annual festival successfully showcases the rich history and traditions of the Wajir people.",
                image:
                  "https://images.unsplash.com/photo-1565342371912-f08915152865?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Health",
                title: "Mobile Veterinary Clinics Launched",
                description:
                  "Outreach program improves livestock health and productivity across remote grazing lands.",
                image:
                  "https://images.unsplash.com/photo-1577782559795-c89b88d3d9e0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Admin",
                title: "Decentralized Registry Services",
                description:
                  "Bringing birth and death registration services closer to sub-county level residents.",
                image:
                  "https://images.unsplash.com/photo-1526628953185-ee8ac968c92a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Security",
                title: "Community Policing Program",
                description:
                  "Local initiative strengthens ties between residents and security agencies for better safety.",
                image:
                  "https://images.unsplash.com/photo-1568285590916-1df8ac1f4c7f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Livestock",
                title: "Value Addition in Hides and Skins",
                description:
                  "Investment incentives for businesses that process leather locally before export.",
                image:
                  "https://images.unsplash.com/photo-1581451000639-c1875c7827e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Mining",
                title: "Mineral Prospecting Grants",
                description:
                  "Funding available for geological surveys and exploration of untapped mineral deposits.",
                image:
                  "https://images.unsplash.com/photo-1558913926-d98c17b01859?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Energy",
                title: "Solar Mini-Grid Development",
                description:
                  "Private sector partnerships sought to develop off-grid solar solutions for remote villages.",
                image:
                  "https://images.unsplash.com/photo-1534438327276-14e530006263?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Connectivity",
                title: "Expanding 4G Network Coverage",
                description:
                  "Collaboration with telcos to increase high-speed internet access in the county headquarters and surrounding towns.",
                image:
                  "https://images.unsplash.com/photo-1563765116743-3edc962b9a11?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agri-Tech",
                title: "Digital Livestock Tracking Systems",
                description:
                  "Promoting the use of GPS and digital tags for efficient herd management and disease monitoring.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Education",
                title: "Mobile Library Initiatives",
                description:
                  "Using technology to provide educational content and resources to students in hard-to-reach areas.",
                image:
                  "https://images.unsplash.com/photo-1456515369986-f448c227847c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Meat",
                title: "Modern Slaughterhouse Construction",
                description:
                  "New facilities meeting international standards to increase meat hygiene and export quality.",
                image:
                  "https://images.unsplash.com/photo-1559132532-a5e236165e3b?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Building",
                title: "Local Brick and Block Manufacturing",
                description:
                  "Incentivizing local production of sustainable building materials to support infrastructure projects.",
                image:
                  "https://images.unsplash.com/photo-1552588329-873d2a0e28f7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Textile",
                title: "Wool and Hair Processing Plant",
                description:
                  "A pilot project for locally processing camel and sheep hair into quality textile products.",
                image:
                  "https://images.unsplash.com/photo-1543782782-b36c2e367809?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Wajir",
            items: [
              {
                category: "Primary",
                title: "Teacher Retention Program",
                description:
                  "New incentives and housing projects to encourage teachers to work in the county's remote schools.",
                image:
                  "https://images.unsplash.com/photo-1550970349-f4e723055415?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "TVET",
                title: "Pastoralist Skills Training Center",
                description:
                  "Vocational training focused on modern veterinary skills, leatherwork, and solar installation.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Infrastructure",
                title: "Renovation of School Dormitories",
                description:
                  "A county-wide project to improve living conditions for boarding students across the region.",
                image:
                  "https://images.unsplash.com/photo-1517705193026-6466f2868877?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Maternal",
                title: "Improved Maternity Care Wards",
                description:
                  "Expansion of capacity and equipment in health facilities to reduce maternal mortality rates.",
                image:
                  "https://images.unsplash.com/photo-1576091160550-2173dba99933?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Outreach",
                title: "Malnutrition Screening Camps",
                description:
                  "Regular medical camps target vulnerable children for early detection and treatment of malnutrition.",
                image:
                  "https://images.unsplash.com/photo-1563236742-12e36e31f0e4?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Infrastructure",
                title: "Ambulance Service Upgrade",
                description:
                  "Acquisition of new, all-terrain ambulances to improve emergency response in rural areas.",
                image:
                  "https://images.unsplash.com/photo-1616434451000-24458f237191?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- MANDERA (FULLY POPULATED) ---
      {
        name: "Mandera",
        description:
          "Mandera County, situated at the border, is a strategic trade point with Somalia and Ethiopia. It’s known for its resilient communities, vibrant cross-border commerce, and efforts towards peace.",
        image:
          "https://images.unsplash.com/photo-1578032311404-88f9e8e5c958?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Trade",
                title: "Border Trade Crossing Modernized",
                description:
                  "New facilities streamline cross-border movement of goods and people with neighboring countries.",
                image:
                  "https://images.unsplash.com/photo-1594950661957-c0e5a9c9f7d2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Peace",
                title: "Inter-Community Peace Accord Signed",
                description:
                  "Local leaders commit to resolving resource conflicts through dialogue and mediation.",
                image:
                  "https://images.unsplash.com/photo-1557992927-1c19b6e82813?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Infrastructure",
                title: "Mandera-Elwak Road Project Commences",
                description:
                  "The vital road link upgrade is set to drastically reduce transport costs and time.",
                image:
                  "https://images.unsplash.com/photo-1615566085189-943e80f970d4?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "ID/Visa",
                title: "E-Passport Services at Border Office",
                description:
                  "Mandera residents can now apply for e-passports locally, improving access to cross-border travel.",
                image:
                  "https://images.unsplash.com/photo-1582260667417-1f4803d2e95a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Customs",
                title: "Trade Facilitation Training for Traders",
                description:
                  "Workshops to help local merchants navigate customs procedures and documentation for import/export.",
                image:
                  "https://images.unsplash.com/photo-1563212624-9c5952f46849?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Disaster",
                title: "Drought Resilience Fund Established",
                description:
                  "New county fund to support families and livestock during prolonged dry seasons.",
                image:
                  "https://images.unsplash.com/photo-1596200213123-080c8a8167f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Logistics",
                title: "Warehousing and Cold Chain Investment",
                description:
                  "Opportunities to build storage facilities supporting cross-border trade of perishables.",
                image:
                  "https://images.unsplash.com/photo-1564344154817-f27376c7c25a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Construction",
                title: "Local Stone Quarrying Licenses",
                description:
                  "Promoting the extraction and processing of quality local construction stones for infrastructure.",
                image:
                  "https://images.unsplash.com/photo-1558913926-d98c17b01859?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agriculture",
                title: "Horticulture in Riverine Areas",
                description:
                  "Investment in modern irrigation systems for high-value crops along the Daua River.",
                image:
                  "https://images.unsplash.com/photo-1502482393282-e56598e35ef7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Comm.",
                title: "Border Surveillance Drone Technology",
                description:
                  "Piloting the use of drones for monitoring border areas and improving security.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "FinTech",
                title: "Mobile Money Agent Network Expansion",
                description:
                  "Incentives for expanding mobile banking access points across all sub-counties.",
                image:
                  "https://images.unsplash.com/photo-1627885474661-399587115867?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Health-Tech",
                title: "Telemedicine Rollout in Remote Clinics",
                description:
                  "Connecting rural clinics to Mandera Referral Hospital specialists via high-speed internet.",
                image:
                  "https://images.unsplash.com/photo-1542884784-fa6d7c711a76?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Energy",
                title: "Assembly of Solar Power Kits",
                description:
                  "Local assembly plant established to produce affordable solar lighting and charging kits.",
                image:
                  "https://images.unsplash.com/photo-1532467411038-55b560b48450?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Food",
                title: "Dairy and Milk Processing Plant",
                description:
                  "Investment opportunity in a facility to process surplus livestock milk into longer-shelf-life products.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Textile",
                title: "Weaving of Traditional Somali Mats",
                description:
                  "Support for community groups to commercialize the weaving of traditional mats (Dabqaad) for export.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Mandera",
            items: [
              {
                category: "Security",
                title: "School Safety and Infrastructure Upgrade",
                description:
                  "Program to enhance security fences and dormitory safety in schools near the border.",
                image:
                  "https://images.unsplash.com/photo-1550970349-f4e723055415?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Higher Ed",
                title: "TVET Welding and Fabrication Programs",
                description:
                  "Focusing technical training on skills needed for infrastructure development and local manufacturing.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Girls",
                title: "Girl-Child Education Scholarship Fund",
                description:
                  "County fund providing full scholarships to high-performing girls from underprivileged backgrounds.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Referral",
                title: "Specialist Surgical Unit Operational",
                description:
                  "Mandera Referral Hospital now capable of complex surgeries, reducing reliance on Nairobi transfers.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Logistics",
                title: "Vaccine Cold Chain Improvement",
                description:
                  "Investing in reliable refrigeration and transport to ensure vaccine potency in high temperatures.",
                image:
                  "https://images.unsplash.com/photo-1559839914-1cb9d0607996?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Outreach",
                title: "Cross-Border Health Campaigns",
                description:
                  "Collaborative campaigns with Somalia and Ethiopia to manage communicable diseases.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- MARSABIT (FULLY POPULATED) ---
      {
        name: "Marsabit",
        description:
          "Marsabit County is a land of natural beauty, home to Marsabit National Park known for its landscape and wildlife. It’s an eco-tourism destination with untapped potential in renewable energy and agriculture.",
        image:
          "https://images.unsplash.com/photo-1687461312374-46e4799052c8?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Tourism",
                title: "Eco-Lodge Investment Attracts Tourists",
                description:
                  "New high-end lodges open near Marsabit National Park, boosting wildlife conservation funding.",
                image:
                  "https://images.unsplash.com/photo-1599394676643-d34e9e0996f0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Energy",
                title: "Lake Turkana Wind Power Expansion",
                description:
                  "Studies commence for the next phase of the massive wind farm project, increasing national capacity.",
                image:
                  "https://images.unsplash.com/photo-1528652613133-d86b9766624d?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Water",
                title: "Protecting the Marsabit Forest Catchment",
                description:
                  "County and community drive to conserve the critical forest that supplies water to the region.",
                image:
                  "https://images.unsplash.com/photo-1502477382455-27a8581775e7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Land",
                title: "Community Land Registration Drive",
                description:
                  "Initiative to register communal land rights, protecting local communities from land grabs.",
                image:
                  "https://images.unsplash.com/photo-1526628953185-ee8ac968c92a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Peace",
                title: "Conflict Resolution Center Established",
                description:
                  "New government center mediates resource-based conflicts between pastoralist communities.",
                image:
                  "https://images.unsplash.com/photo-1557992927-1c19b6e82813?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Admin",
                title: "Sub-County Offices Digitalized",
                description:
                  "Bringing essential administrative services like licenses and permits online at the local level.",
                image:
                  "https://images.unsplash.com/photo-1521295914565-d064af9235e2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Horticulture",
                title: "Highland Vegetable Farming Investment",
                description:
                  "Opportunities in irrigated farming of high-value vegetables in the cool highlands of Marsabit.",
                image:
                  "https://images.unsplash.com/photo-1502482393282-e56598e35ef7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Eco-Tourism",
                title: "Cultural Village Homestay Development",
                description:
                  "Grants available for local communities to establish authentic cultural tourism experiences.",
                image:
                  "https://images.unsplash.com/photo-1565342371912-f08915152865?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Renewables",
                title: "Wind Farm Component Maintenance",
                description:
                  "Local business partnerships sought for the maintenance and supply of parts for the wind power projects.",
                image:
                  "https://images.unsplash.com/photo-1528652613133-d86b9766624d?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Agri-Tech",
                title: "Precision Grazing Apps Launched",
                description:
                  "Mobile apps utilize satellite data to help pastoralists find optimal grazing lands and water points.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Education",
                title: "Digital Training for Tour Guides",
                description:
                  "Programs to teach local guides digital marketing and online booking systems for tourism services.",
                image:
                  "https://images.unsplash.com/photo-1599394676643-d34e9e0996f0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Power",
                title: "Smart Grid Pilot Project",
                description:
                  "Testing smart energy meters and distribution technologies to manage fluctuating wind power output.",
                image:
                  "https://images.unsplash.com/photo-1532467411038-55b560b48450?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Textile",
                title: "Traditional Beadwork Commercialization",
                description:
                  "Support for women's groups to manufacture and export high-quality, authentic Samburu and Rendille beadwork.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Leather",
                title: "Artisan Leather Goods Workshop",
                description:
                  "Training and facilities to produce finished leather goods like sandals and bags from local hides.",
                image:
                  "https://images.unsplash.com/photo-1581451000639-c1875c7827e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agribusiness",
                title: "Fruit and Date Processing Facility",
                description:
                  "Investment in a plant to process locally grown fruits and dates into dried goods and juice concentrates.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Marsabit",
            items: [
              {
                category: "TVET",
                title: "Hospitality and Tourism Training",
                description:
                  "Vocational training programs focusing on culinary arts, guiding, and lodge management to serve the tourism sector.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Early Ed",
                title: "Nomadic School Mobility Program",
                description:
                  "Portable classroom units and flexible teaching schedules to ensure continuity for pastoralist children.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Infrastructure",
                title: "County University Satellite Campus",
                description:
                  "Establishment of a local university campus offering courses relevant to renewable energy and ecology.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Dental",
                title: "First Mobile Dental Clinic Launched",
                description:
                  "A fully equipped mobile clinic providing essential dental services to remote communities for the first time.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Staffing",
                title: "Recruiting Local Health Personnel",
                description:
                  "Incentives and scholarships to train and retain doctors and nurses from the local population.",
                image:
                  "https://images.unsplash.com/photo-1542884784-fa6d7c711a76?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Maternal",
                title: "Antenatal Care Outreach to Villages",
                description:
                  "Regular medical teams visiting villages to ensure all pregnant women receive necessary care and nutrition advice.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- ISIOLO (FULLY POPULATED) ---
      {
        name: "Isiolo",
        description:
          "Isiolo County serves as a gateway to Northern Kenya, located on the LAPSSET corridor. It’s a melting pot of cultures, with opportunities in tourism, livestock, and as a transport & economic hub in the region.",
        image:
          "https://images.unsplash.com/photo-1578032311404-88f9e8e5c958?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Transport",
                title: "LAPSSET Corridor Phase Completion",
                description:
                  "Significant progress on the Lamu-Port-South Sudan-Ethiopia-Transport Corridor boosts Isiolo’s logistical role.",
                image:
                  "https://images.unsplash.com/photo-1558980835-f044957e8412?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Tourism",
                title: "New Isiolo International Airport Routes",
                description:
                  "The airport is attracting new regional airlines, enhancing connectivity for trade and tourism.",
                image:
                  "https://images.unsplash.com/photo-1582260667417-1f4803d2e95a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Culture",
                title: "Inter-Cultural Exchange Center Opens",
                description:
                  "A new facility promotes dialogue and understanding among Isiolo’s diverse ethnic groups.",
                image:
                  "https://images.unsplash.com/photo-1516085189736-a193796d4af4?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Planning",
                title: "Isiolo County Spatial Plan Finalized",
                description:
                  "Official plan guides future infrastructure and settlement development, focusing on the LAPSSET zone.",
                image:
                  "https://images.unsplash.com/photo-1526628953185-ee8ac968c92a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Admin",
                title: "One-Stop Business Center Established",
                description:
                  "Streamlining the process for local and foreign investors to obtain licenses and permits quickly.",
                image:
                  "https://images.unsplash.com/photo-1521295914565-d064af9235e2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Sanitation",
                title: "Integrated Waste Management Program",
                description:
                  "County initiative to improve solid waste collection and recycling in Isiolo town.",
                image:
                  "https://images.unsplash.com/photo-1596200213123-080c8a8167f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Logistics",
                title: "Dry Port and Transit Hub Investment",
                description:
                  "Major opportunities in developing logistics and distribution centers serving the LAPSSET corridor.",
                image:
                  "https://images.unsplash.com/photo-1564344154817-f27376c7c25a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Hospitality",
                title: "Airport Hotel and Convention Center",
                description:
                  "Call for investors to develop modern accommodation to serve business and transit travelers.",
                image:
                  "https://images.unsplash.com/photo-1599394676643-d34e9e0996f0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Energy",
                title: "Biomass and Geothermal Exploration",
                description:
                  "Licenses available for exploiting alternative energy sources to power the emerging industrial zones.",
                image:
                  "https://images.unsplash.com/photo-1532467411038-55b560b48450?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Logistics-Tech",
                title: "Digital Tracking for Transit Goods",
                description:
                  "Implementation of a digital system to track cargo moving through the LAPSSET corridor.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "E-Gov",
                title: "Public Wi-Fi Hotspots in Isiolo Town",
                description:
                  "Free high-speed internet access rolled out in public spaces to support digital services and business.",
                image:
                  "https://images.unsplash.com/photo-1563765116743-3edc962b9a11?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Tech Hub",
                title: "Youth Innovation Challenge",
                description:
                  "County-sponsored competition to find tech solutions for local challenges in water and livestock management.",
                image:
                  "https://images.unsplash.com/photo-1552581234-26160f608093?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Construction",
                title: "Assembly of Prefabricated Housing Units",
                description:
                  "Factory established to produce fast, affordable housing components to meet growing urban demand.",
                image:
                  "https://images.unsplash.com/photo-1552588329-873d2a0e28f7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agribusiness",
                title: "Livestock Feed and Supplements Plant",
                description:
                  "New factory producing high-quality feeds to support intensive livestock farming in the area.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Textile",
                title: "Garment Manufacturing for Logistics Uniforms",
                description:
                  "A manufacturing hub to supply uniforms and protective gear for the LAPSSET and transport sector.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Isiolo",
            items: [
              {
                category: "TVET",
                title: "Logistics and Transport Management Courses",
                description:
                  "Technical institutes introduce specialized courses to train personnel for the LAPSSET corridor jobs.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Scholarship",
                title: "LAPSSET Skills Scholarship Program",
                description:
                  "County program funding youth education in fields relevant to the large-scale transport project.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Language",
                title: "Mandarin and Somali Language Training",
                description:
                  "New language courses offered to students and traders to facilitate international business.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Staffing",
                title: "Recruitment of Specialized Hospital Staff",
                description:
                  "Hiring specialists to improve the quality of care at the Isiolo County Referral Hospital.",
                image:
                  "https://images.unsplash.com/photo-1542884784-fa6d7c711a76?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Infrastructure",
                title: "Upgrading Rural Health Dispensaries",
                description:
                  "A project to renovate and equip 15 dispensaries across the sub-counties.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Emergency",
                title: "Road Traffic Accident Response Unit",
                description:
                  "Establishing a dedicated quick response unit to handle medical emergencies on the major transit highways.",
                image:
                  "https://images.unsplash.com/photo-1616434451000-24458f237191?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "nairobi",
    title: "Nairobi Region",
    longTitle: "Innovation & Growth in Nairobi Region",
    description:
      "Kenya's bustling capital, a hub of innovation, commerce, and culture. Discover diverse experiences, from urban exploration to wildlife encounters in the national park.",
    descriptionLong:
      "Nairobi Region stands as the heartbeat of Kenya, bringing together modernity and tradition. It is not only the seat of government and corporate headquarters but also a cultural melting pot. Nairobi National Park, located within the city, uniquely combines wildlife conservation with urban life, showcasing Kenya’s balance between progress and nature.",
    image: NairobiRegionImage,
    counties: [
      {
        name: "Nairobi",
        description:
          "Nairobi County is Kenya's capital and economic powerhouse, hosting government institutions, multinational corporations, and Nairobi National Park.",
        image:
          "https://images.unsplash.com/photo-1584473450220-9f8e6a12b3ed?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Finance",
                title: "Nairobi Stock Exchange Hits Record Highs",
                description:
                  "The NSE records unprecedented growth driven by tech and banking sector performance.",
                image:
                  "https://images.unsplash.com/photo-1521295914565-d064af9235e2?w=400&auto=format&fit=crop&q=80&crop=faces", // Business newspaper/stock chart
              },
              {
                category: "Infrastructure",
                title: "Nairobi Expressway Expansion Plan",
                description:
                  "The government announces the next phase of the Expressway project to decongest key city routes.",
                image:
                  "https://images.unsplash.com/photo-1584473450220-9f8e6a12b3ed?w=400&auto=format&fit=crop&q=80&crop=faces", // Modern highway/skyline
              },
              {
                category: "Tourism",
                title: "Nairobi National Park Records Highest Visitor Numbers",
                description:
                  "Strong domestic and international tourism supports conservation efforts in the city's unique park.",
                image:
                  "https://images.unsplash.com/photo-1596200213123-080c8a8167f1?w=400&auto=format&fit=crop&q=80&crop=faces", // Safari animals with city skyline
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "City Planning",
                title: "Online Building Permit Approval System",
                description:
                  "Nairobi introduces a fully digitized portal to fast-track construction permits and reduce bureaucracy.",
                image:
                  "https://images.unsplash.com/photo-1552588329-873d2a0e28f7?w=400&auto=format&fit=crop&q=80&crop=faces", // City architecture blueprint
              },
              {
                category: "Transport",
                title: "Integrated Public Transport System (BRT)",
                description:
                  "Rollout of cashless payment and dedicated bus lanes to improve urban commuting efficiency.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces", // Modern bus/transport hub
              },
              {
                category: "Security",
                title: "CCTV Expansion for Enhanced Public Safety",
                description:
                  "Investment in city-wide surveillance technology to monitor traffic and curb crime.",
                image:
                  "https://images.unsplash.com/photo-1568285590916-1df8ac1f4c7f?w=400&auto=format&fit=crop&q=80&crop=faces", // Surveillance room/security camera
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Real Estate",
                title: "Affordable Housing Public-Private Partnerships",
                description:
                  "Government invites private developers to construct over 10,000 low-cost housing units.",
                image:
                  "https://images.unsplash.com/photo-1563212624-9c5952f46849?w=400&auto=format&fit=crop&q=80&crop=faces", // Modern housing/construction
              },
              {
                category: "FinTech",
                title: "Venture Capital Access for Tech Startups",
                description:
                  "New regional funds target early-stage Nairobi-based financial technology companies.",
                image:
                  "https://images.unsplash.com/photo-1556742502-ec7c9a6331a1?w=400&auto=format&fit=crop&q=80&crop=faces", // People collaborating at computer
              },
              {
                category: "Waste Management",
                title: "Commercial Recycling and Waste-to-Energy Plants",
                description:
                  "Tenders issued for private investment in large-scale waste processing infrastructure.",
                image:
                  "https://images.unsplash.com/photo-1502482393282-e56598e35ef7?w=400&auto=format&fit=crop&q=80&crop=faces", // Recycling facility
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Connectivity",
                title: "5G Network Rollout Completed in CBD",
                description:
                  "Nairobi achieves full 5G coverage in the Central Business District, boosting enterprise connectivity.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces", // Server room/data center
              },
              {
                category: "AI/ML",
                title: "Launch of African AI Research Center",
                description:
                  "A new academic and commercial hub dedicated to developing Artificial Intelligence applications for Africa.",
                image:
                  "https://images.unsplash.com/photo-1552581234-26160f608093?w=400&auto=format&fit=crop&q=80&crop=faces", // People collaborating at computers
              },
              {
                category: "E-Commerce",
                title: "Last-Mile Delivery Optimization Pilots",
                description:
                  "Logistics companies test drone and electric vehicle solutions for faster urban parcel delivery.",
                image:
                  "https://images.unsplash.com/photo-1627885474661-399587115867?w=400&auto=format&fit=crop&q=80&crop=faces", // Delivery/Logistics graphic
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Automotive",
                title: "Electric Vehicle Assembly Plant Inaugurated",
                description:
                  "First local assembly line for electric motorcycles and small passenger vehicles begins operation.",
                image:
                  "https://images.unsplash.com/photo-1532467411038-55b560b48450?w=400&auto=format&fit=crop&q=80&crop=faces", // Assembly line/electric car
              },
              {
                category: "Pharma",
                title: "Expansion of Regional Pharmaceutical Production",
                description:
                  "Local manufacturers increase capacity to produce essential generic medicines for East Africa.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces", // Laboratory/medical manufacturing
              },
              {
                category: "Textile",
                title: "Modern Export Processing Zone (EPZ) for Apparel",
                description:
                  "New facilities offering tax incentives for high-volume garment manufacturing aimed at international markets.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces", // Fabric/Textile factory
              },
            ],
          },
          {
            title: "Education in Nairobi",
            items: [
              {
                category: "University",
                title: "Global Partnership for Digital Skills Training",
                description:
                  "UoN collaborates with tech giants to offer certification in cloud computing and cyber security.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces", // Students in a lecture hall
              },
              {
                category: "TVET",
                title: "Specialized Training for Automotive Technicians",
                description:
                  "Technical colleges adapt curriculum to train mechanics for modern electric and hybrid vehicles.",
                image:
                  "https://images.unsplash.com/photo-1541829070744-ce3f56282367?w=400&auto=format&fit=crop&q=80&crop=faces", // People working on machinery
              },
              {
                category: "Literacy",
                title:
                  "Adult Digital Literacy Programs in Informal Settlements",
                description:
                  "Community centers offer free training to empower adults with essential computer skills.",
                image:
                  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&auto=format&fit=crop&q=80&crop=faces", // Classroom setting/learning
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Specialized",
                title: "Launch of Regional Cancer Treatment Center",
                description:
                  "New facility with advanced radiotherapy and chemotherapy units serves the wider East African region.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces", // Advanced medical equipment
              },
              {
                category: "Insurance",
                title: "Universal Health Coverage (UHC) Enrollment Drive",
                description:
                  "Mass registration campaign ensures all Nairobi residents access affordable medical services.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces", // Insurance/health sign-up
              },
              {
                category: "Emergency",
                title: "Upgrading City Ambulance and Fire Services",
                description:
                  "Investment in modern vehicles and training to reduce emergency response times in urban traffic.",
                image:
                  "https://images.unsplash.com/photo-1616434451000-24458f237191?w=400&auto=format&fit=crop&q=80&crop=faces", // Ambulance/Emergency services
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "riftvalley",
    title: "Rift Valley Region",
    longTitle: "Expanding Opportunities in Rift Valley",
    description:
      "A geological marvel, home to stunning lakes, active volcanoes, and vast plains. A land of contrasts, from fertile farmlands to wildlife-rich national parks.",
    descriptionLong:
      "The Rift Valley Region is Kenya’s largest and most diverse region, stretching across fertile highlands, world-famous lakes, and wildlife conservancies. Known as the cradle of mankind due to archaeological discoveries, it also serves as Kenya’s breadbasket and a leading destination for tourism, athletics, and cultural heritage.",
    image: RiftValleyRegionImage,
    counties: [
      // --- TURKANA COUNTY ---
      {
        name: "Turkana",
        description:
          "Known for Lake Turkana, resource potential (oil/aquifer), and resilient pastoralist culture.",
        image:
          "https://images.unsplash.com/photo-1542472719-fd6d71b3cc35?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Energy",
                title: "Oil Exploration Phase II Begins",
                description:
                  "New seismic surveys commence in the Lokichar Basin, boosting regional employment hopes.",
                image:
                  "https://images.unsplash.com/photo-1532467411038-55b560b48450?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Water",
                title: "Loperot Aquifer Tapping Project Launched",
                description:
                  "Major initiative aims to provide sustainable water supply to county headquarters and dry areas.",
                image:
                  "https://images.unsplash.com/photo-1633555513813-f94d0c1e8784?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Culture",
                title: "Turkana Artifacts Exhibit at National Museum",
                description:
                  "A collection highlighting the ancient history and unique culture of the Turkana people opens in Nairobi.",
                image:
                  "https://images.unsplash.com/photo-1565342371912-f08915152865?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Land",
                title: "Community Land Registration Drive",
                description:
                  "Initiative to register communal land rights, protecting local pastoralist territories.",
                image:
                  "https://images.unsplash.com/photo-1526628953185-ee8ac968c92a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Disaster",
                title: "Drought Mitigation and Livestock Feeding Program",
                description:
                  "Emergency fund activated to provide relief and supplementary feed during dry spells.",
                image:
                  "https://images.unsplash.com/photo-1596200213123-080c8a8167f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Health",
                title: "Mobile Immunization Clinics for Remote Areas",
                description:
                  "Outreach teams ensuring child vaccination reaches nomadic populations.",
                image:
                  "https://images.unsplash.com/photo-1559839914-1cb9d0607996?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Fisheries",
                title: "Lake Turkana Fish Processing and Export",
                description:
                  "Investment sought for cold chain logistics and value-addition processing of lake produce.",
                image:
                  "https://images.unsplash.com/photo-1582236966601-382946c98694?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Mining",
                title: "Renewable Energy Component Supply Chains",
                description:
                  "Opportunities to establish service companies supporting oil, gas, and renewable energy sites.",
                image:
                  "https://images.unsplash.com/photo-1558913926-d98c17b01859?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Tourism",
                title: "Cultural Tourism Camp Development",
                description:
                  "Grants for establishing community-owned camps near Lake Turkana attractions.",
                image:
                  "https://images.unsplash.com/photo-1599394676643-d34e9e0996f0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Data",
                title: "Remote Sensing for Water Resource Mapping",
                description:
                  "Utilizing drone and satellite imagery to monitor grazing land and aquifer levels.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Connectivity",
                title: "Solar-Powered Satellite Internet Hubs",
                description:
                  "Pilot project to provide internet access to sub-county government offices and schools.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "FinTech",
                title: "Mobile Cash Transfers for Drought Relief",
                description:
                  "Adoption of mobile money platforms for efficient and transparent distribution of relief funds.",
                image:
                  "https://images.unsplash.com/photo-1627885474661-399587115867?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Energy",
                title: "Oil Pipeline Component Fabrication Workshop",
                description:
                  "Local workshop offering light fabrication and maintenance services for the petroleum sector.",
                image:
                  "https://images.unsplash.com/photo-1532467411038-55b560b48450?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Fisheries",
                title: "Net and Boat Repair Center",
                description:
                  "Establishment of a local facility to manufacture and repair fishing equipment for Lake Turkana.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Building",
                title: "Pre-Cast Concrete Block Production",
                description:
                  "Local facility meeting the demand for construction materials driven by infrastructure development.",
                image:
                  "https://images.unsplash.com/photo-1552588329-873d2a0e28f7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Turkana",
            items: [
              {
                category: "Skills",
                title: "Petroleum and Gas Technical Training",
                description:
                  "TVET colleges introduce certified courses to prepare youth for jobs in the emerging energy sector.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Primary",
                title: "Mobile Schools for Nomadic Families",
                description:
                  "Special portable educational kits and teachers deployed to follow pastoralist movements.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Higher Ed",
                title: "Turkana University College Expansion",
                description:
                  "New faculty focusing on water resource management and archaeology added.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Referral",
                title: "Upgrading Lodwar County Referral Hospital",
                description:
                  "Installation of specialized diagnostic equipment and expansion of surgical theatres.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Staffing",
                title: "Recruitment of Remote Area Medical Officers",
                description:
                  "Incentive packages for doctors and nurses deployed to hard-to-reach sub-counties.",
                image:
                  "https://images.unsplash.com/photo-1542884784-fa6d7c711a76?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Prevention",
                title: "Tackling Malnutrition in Children",
                description:
                  "County-wide feeding and health education programs targeting vulnerable children and mothers.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- WEST POKOT COUNTY ---
      {
        name: "West Pokot",
        description:
          "Rich in agriculture, livestock, and mineral resources, known for its scenic hills and cultural heritage.",
        image:
          "https://images.unsplash.com/photo-1754249575614-40e79383434d?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Agriculture",
                title: "Fruit Farming Boom in Highlands",
                description:
                  "Farmers adopt new high-value crops like avocado and mango, increasing their incomes.",
                image:
                  "https://images.unsplash.com/photo-1502482393282-e56598e35ef7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Infrastructure",
                title: "Roads Network Upgrade in Trans-boundary Areas",
                description:
                  "Key roads connecting the county to neighboring regions are being tarmacced to improve trade.",
                image:
                  "https://images.unsplash.com/photo-1615566085189-943e80f970d4?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Security",
                title: "Peace Initiative Yields Positive Results",
                description:
                  "Local peace committees successfully resolve cross-border conflicts, improving stability for pastoralists.",
                image:
                  "https://images.unsplash.com/photo-1557992927-1c19b6e82813?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Water",
                title: "Community Water Pumping Stations Commissioned",
                description:
                  "Several solar-powered water projects launched to serve remote villages and schools.",
                image:
                  "https://images.unsplash.com/photo-1633555513813-f94d0c1e8784?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Admin",
                title: "Digital Birth Registration for Children",
                description:
                  "Accelerated campaign ensures timely and accurate documentation for newborns and young children.",
                image:
                  "https://images.unsplash.com/photo-1526628953185-ee8ac968c92a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Livestock",
                title: "Free Vaccination for Cattle and Goats",
                description:
                  "County-funded mass vaccination drives to prevent common livestock diseases.",
                image:
                  "https://images.unsplash.com/photo-1577782559795-c89b88d3d9e0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Agribusiness",
                title: "Cold Storage Facilities for Perishables",
                description:
                  "Investment in cold chain logistics to preserve horticulture products for export markets.",
                image:
                  "https://images.unsplash.com/photo-1564344154817-f27376c7c25a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Mining",
                title: "Limestone and Industrial Mineral Processing",
                description:
                  "Opportunities in value addition to mineral resources like limestone and construction aggregates.",
                image:
                  "https://images.unsplash.com/photo-1558913926-d98c17b01859?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Tourism",
                title: "Eco-Lodge Development on the Escarpment",
                description:
                  "Private investment sought for high-end eco-tourism ventures capitalizing on scenic views.",
                image:
                  "https://images.unsplash.com/photo-1599394676643-d34e9e0996f0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "FinTech",
                title: "Digital Banking for Savings Groups",
                description:
                  "Training programs help community-based Savings and Credit Co-operative Societies (SACCOs) adopt mobile banking.",
                image:
                  "https://images.unsplash.com/photo-1627885474661-399587115867?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agri-Tech",
                title: "Mobile Weather and Market Price Alerts",
                description:
                  "System alerts farmers to weather patterns and current market prices via SMS.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Education",
                title: "E-Learning Centers in TVET Institutions",
                description:
                  "Equipping vocational centers with computers and internet for digital learning.",
                image:
                  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Agribusiness",
                title: "Fruit Juice and Pulp Processing Plant",
                description:
                  "Investment in a plant to process high-volume highland fruits into concentrates.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Leather",
                title: "Tanning and Leather Goods Production",
                description:
                  "Local facilities focusing on high-quality leather tanning and the creation of artisan goods.",
                image:
                  "https://images.unsplash.com/photo-1581451000639-c1875c7827e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Building",
                title: "Cement Production from Local Limestone",
                description:
                  "Feasibility studies begin for a mini-cement plant to utilize local limestone deposits.",
                image:
                  "https://images.unsplash.com/photo-1552588329-873d2a0e28f7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in West Pokot",
            items: [
              {
                category: "Skills",
                title: "Building and Construction Trades TVET",
                description:
                  "Training programs focused on masonry, plumbing, and electrical wiring to support local construction boom.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Infrastructure",
                title: "Boarding School Infrastructure Improvement",
                description:
                  "Renovation of dormitories and classrooms to enhance the learning environment.",
                image:
                  "https://images.unsplash.com/photo-1517705193026-6466f2868877?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Higher Ed",
                title: "Agricultural Extension Programs at Kabianga Satellite",
                description:
                  "University programs focus on drought-resistant farming and livestock management.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Staffing",
                title: "Local Medical Cadres Training Program",
                description:
                  "County-sponsored scholarships for students pursuing medicine and nursing to serve locally.",
                image:
                  "https://images.unsplash.com/photo-1542884784-fa6d7c711a76?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Maternal",
                title: "Upgrading Rural Maternity Wards",
                description:
                  "Equipping health centers with modern delivery equipment to reduce maternal mortality.",
                image:
                  "https://images.unsplash.com/photo-1576091160550-2173dba99933?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Prevention",
                title: "Snake Bite and Tropical Disease Management",
                description:
                  "Specialized training for health workers on managing common tropical ailments and snake bites.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- SAMBURU COUNTY ---
      {
        name: "Samburu",
        description:
          "Famous for Samburu National Reserve, unique wildlife, and rich cultural heritage of the Samburu people.",
        image:
          "https://images.unsplash.com/photo-1578032311404-88f9e8e5c958?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Tourism",
                title: "Samburu Special Five Conservation Success",
                description:
                  "Increased populations of the Grevy's zebra and reticulated giraffe boost tourist interest.",
                image:
                  "https://images.unsplash.com/photo-1596200213123-080c8a8167f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Development",
                title: "Ewaso Ng'iro River Water Management Plan",
                description:
                  "A collaborative project to sustainably manage the vital river flowing through the reserves.",
                image:
                  "https://images.unsplash.com/photo-1633555513813-f94d0c1e8784?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Culture",
                title: "Traditional Beadwork Gains Global Recognition",
                description:
                  "Local women's groups secure export contracts for authentic Samburu beadwork and jewelry.",
                image:
                  "https://images.unsplash.com/photo-1565342371912-f08915152865?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Admin",
                title: "Mobile Public Service Delivery Units",
                description:
                  "Bringing vital services like ID registration and tax compliance closer to pastoralist communities.",
                image:
                  "https://images.unsplash.com/photo-1521295914565-d064af9235e2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Health",
                title: "Special Maternal Care for Remote Communities",
                description:
                  "Incentives for expectant mothers to deliver at health facilities, reducing home births.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Security",
                title: "Community Conservancy Ranger Training",
                description:
                  "Enhanced training for local rangers to combat poaching and manage human-wildlife conflict.",
                image:
                  "https://images.unsplash.com/photo-1568285590916-1df8ac1f4c7f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Tourism",
                title: "Wildlife Photography and Safari Camp Investment",
                description:
                  "Opportunities in developing high-value, low-impact safari experiences.",
                image:
                  "https://images.unsplash.com/photo-1599394676643-d34e9e0996f0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Livestock",
                title: "High-Quality Meat Processing for Hospitality",
                description:
                  "Establishing a local slaughterhouse meeting standards to supply county lodges and hotels.",
                image:
                  "https://images.unsplash.com/photo-1559132532-a5e236165e3b?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Renewables",
                title: "Off-Grid Solar Solutions for Lodges",
                description:
                  "Companies sought to install and maintain large-scale solar arrays for tourism facilities.",
                image:
                  "https://images.unsplash.com/photo-1534438327276-14e530006263?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Conservation",
                title: "GPS Tracking for Wildlife Monitoring",
                description:
                  "Using digital collars and apps to track key species movements and prevent poaching.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Connectivity",
                title: "Digital Access Points in Trading Centers",
                description:
                  "Establishment of internet cafes and Wi-Fi points in Wamba and Maralal towns.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Culture",
                title: "Online Marketplace for Artisan Goods",
                description:
                  "Developing an e-commerce platform for Samburu crafts and cultural products.",
                image:
                  "https://images.unsplash.com/photo-1556742502-ec7c9a6331a1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Textile",
                title: "Beadwork and Leather Accessory Production",
                description:
                  "Scaling up production of cultural items for the tourism and export markets.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Food",
                title: "Dairy Processing for Yoghurt and Milk Powder",
                description:
                  "Plant investment to process surplus milk from pastoralist herds into preserved products.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Energy",
                title: "Solar Panel Installation and Maintenance Kits",
                description:
                  "Small-scale assembly of components for household and small business solar setups.",
                image:
                  "https://images.unsplash.com/photo-1534438327276-14e530006263?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Samburu",
            items: [
              {
                category: "TVET",
                title: "Hospitality and Safari Guiding Courses",
                description:
                  "Specialized training to prepare local youth for employment in the tourism industry.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Primary",
                title: "School Feeding Program Expansion",
                description:
                  "Enhancing coverage of school meals to boost enrollment and retention, especially for girls.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Higher Ed",
                title: "Wildlife Management Diploma Programs",
                description:
                  "Courses focused on rangeland management, veterinary science, and conservation.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Infrastructure",
                title: "Maralal Referral Hospital Upgrade",
                description:
                  "Adding an isolation ward and improving equipment for treating infectious diseases.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Outreach",
                title: "Pastoralist Health Camps and Clinics",
                description:
                  "Regular mobile clinics deployed to ensure remote families receive basic medical check-ups.",
                image:
                  "https://images.unsplash.com/photo-1559839914-1cb9d0607996?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Training",
                title: "Community Health Volunteer Empowerment",
                description:
                  "Intensive training for local volunteers to manage basic first aid and hygiene education.",
                image:
                  "https://images.unsplash.com/photo-1542884784-fa6d7c711a76?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- TRANS NZOIA COUNTY ---
      {
        name: "Trans Nzoia",
        description:
          "Agricultural hub with fertile soils, famous for large-scale maize and wheat farming.",
        image:
          "https://images.unsplash.com/photo-1502482393282-e56598e35ef7?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Agriculture",
                title: "Record Maize Harvest Expected",
                description:
                  "Favorable weather and subsidized fertilizer lead to projections of a bumper maize harvest.",
                image:
                  "https://images.unsplash.com/photo-1502482393282-e56598e35ef7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Development",
                title: "Kitale Town Beautification Project",
                description:
                  "The county headquarters undergoes an urban renewal project to improve its business environment.",
                image:
                  "https://images.unsplash.com/photo-1584473450220-9f8e6a12b3ed?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Infrastructure",
                title: "New Grain Storage Silos Commissioned",
                description:
                  "Modern storage facilities help farmers reduce post-harvest losses and manage grain supply.",
                image:
                  "https://images.unsplash.com/photo-1564344154817-f27376c7c25a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Agriculture",
                title: "Soil Testing and Crop Rotation Advice",
                description:
                  "Agricultural extension officers offer free testing services to optimize farm productivity.",
                image:
                  "https://images.unsplash.com/photo-1526628953185-ee8ac968c92a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Health",
                title: "Vector-Borne Disease Control Campaign",
                description:
                  "Initiative focuses on fumigation and public awareness to control malaria and other diseases.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Land",
                title: "Issuance of Title Deeds Accelerated",
                description:
                  "County government speeds up land regularization and title deed processing for property owners.",
                image:
                  "https://images.unsplash.com/photo-1521295914565-d064af9235e2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Agribusiness",
                title: "Value Addition in Grain Milling and Baking",
                description:
                  "Investment sought for mills, bakeries, and pasta production facilities.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Dairy",
                title: "Expansion of Dairy Processing Plants",
                description:
                  "Opportunities in milk cooling, pasteurization, and production of cheese and yoghurt.",
                image:
                  "https://images.unsplash.com/photo-1559132532-a5e236165e3b?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Machinery",
                title: "Agricultural Equipment Leasing and Maintenance",
                description:
                  "Demand for specialized farm machinery leasing services and repair workshops.",
                image:
                  "https://images.unsplash.com/photo-1541829070744-ce3f56282367?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Agri-Tech",
                title: "Drone Spraying Services for Large Farms",
                description:
                  "Adoption of drone technology for precise application of fertilizers and pesticides.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "FinTech",
                title: "Mobile Lending for Farm Inputs",
                description:
                  "Development of mobile platforms offering micro-loans for purchasing certified seeds and fertilizers.",
                image:
                  "https://images.unsplash.com/photo-1627885474661-399587115867?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Data",
                title: "Digital Farmer Registration Database",
                description:
                  "Creating a centralized database to streamline subsidy distribution and extension services.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Agribusiness",
                title: "Manufacturing of Farm Implements",
                description:
                  "Local fabrication of simple agricultural tools, ploughs, and planters.",
                image:
                  "https://images.unsplash.com/photo-1541829070744-ce3f56282367?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Packaging",
                title: "Paper and Sisal Packaging Materials",
                description:
                  "Factory producing bags and packaging materials for the grain and flour industry.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Chemicals",
                title: "Fertilizer Blending Plant",
                description:
                  "Investment in a facility to blend custom fertilizers suitable for local soil types.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Trans Nzoia",
            items: [
              {
                category: "TVET",
                title: "Agri-Mechanization and Veterinary Courses",
                description:
                  "Technical training focused on farm machinery repair, operation, and animal health.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Higher Ed",
                title: "Expansion of Kitale National Polytechnic",
                description:
                  "Adding new departments focusing on food processing technology and business management.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Primary",
                title: "Computer Lab Donation to Rural Schools",
                description:
                  "NGO-led initiative provides digital learning tools to over 50 primary schools.",
                image:
                  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Referral",
                title: "County Referral Hospital Capacity Building",
                description:
                  "Training specialized personnel and expanding bed capacity to serve the growing population.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Insurance",
                title: "Community Enrollment for NHIF",
                description:
                  "Mass registration drive to ensure all farmers and laborers have health insurance coverage.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Hygiene",
                title: "Sanitation and Water Quality Control",
                description:
                  "Public health campaigns focusing on safe water handling and hygiene practices to prevent waterborne diseases.",
                image:
                  "https://images.unsplash.com/photo-1542472719-fd6d71b3cc35?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- UASIN GISHU COUNTY ---
      {
        name: "Uasin Gishu",
        description:
          "Eldoret town, Kenya’s breadbasket, home to major universities and a growing industrial center.",
        image:
          "https://images.unsplash.com/photo-1584473450220-9f8e6a12b3ed?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Infrastructure",
                title: "Eldoret International Airport Cargo Expansion",
                description:
                  "Upgrade of facilities to handle increased agricultural and flower export volumes.",
                image:
                  "https://images.unsplash.com/photo-1582260667417-1f4803d2e95a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Sports",
                title: "Major International Marathon Announced",
                description:
                  "Eldoret to host a world-class marathon, solidifying its 'City of Champions' status.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Economy",
                title: "Textile Factory Recruitment Drive",
                description:
                  "Local apparel manufacturer announces plans to hire over 500 new employees.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Urban",
                title: "Eldoret City Council Digitizes Service Payments",
                description:
                  "Residents can now pay parking fees, licenses, and rates through mobile platforms.",
                image:
                  "https://images.unsplash.com/photo-1521295914565-d064af9235e2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Health",
                title: "Moi Teaching and Referral Hospital Expansion",
                description:
                  "Major government funding allocated for new specialist wings at the regional hospital.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Security",
                title: "Police Modernization and Community Partnership",
                description:
                  "Improved rapid response units and greater transparency in local policing.",
                image:
                  "https://images.unsplash.com/photo-1568285590916-1df8ac1f4c7f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Logistics",
                title: "Inland Container Depot (ICD) Services",
                description:
                  "Opportunities in warehousing, clearing, and forwarding services near the ICD.",
                image:
                  "https://images.unsplash.com/photo-1564344154817-f27376c7c25a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agribusiness",
                title: "Poultry and Livestock Feed Manufacturing",
                description:
                  "Investment in feed processing plants to serve the region's intensive farming sector.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Real Estate",
                title: "Student Accommodation Development",
                description:
                  "High demand for quality housing driven by the large number of university students.",
                image:
                  "https://images.unsplash.com/photo-1563212624-9c5952f46849?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Health-Tech",
                title: "Telemedicine Services for Rural Clinics",
                description:
                  "MTRH pioneers a network connecting specialists to remote clinics via digital links.",
                image:
                  "https://images.unsplash.com/photo-1542884784-fa6d7c711a76?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agri-Tech",
                title: "Blockchain for Crop Traceability",
                description:
                  "Pilot program to track export crops like avocados from farm to international market.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Tech Hub",
                title: "Innovation Center for University Startups",
                description:
                  "New hub provides mentorship and funding for tech ventures by students and faculty.",
                image:
                  "https://images.unsplash.com/photo-1552581234-26160f608093?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Textile",
                title: "Apparel and Garment Export Manufacturing",
                description:
                  "Expansion of factories producing clothing for major global fashion brands.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Food",
                title: "Instant Noodle and Cereal Processing",
                description:
                  "Investment in fast-moving consumer goods (FMCG) using locally sourced wheat and maize.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Building",
                title: "Steel and Metal Fabrication for Infrastructure",
                description:
                  "Workshops producing components for road signs, bridges, and construction projects.",
                image:
                  "https://images.unsplash.com/photo-1552588329-873d2a0e28f7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Uasin Gishu",
            items: [
              {
                category: "University",
                title: "Medical School Capacity Increase at Moi University",
                description:
                  "New programs launched to train specialized doctors and medical researchers.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "TVET",
                title: "Logistics and Supply Chain Management Courses",
                description:
                  "Technical colleges offer training to support the regional transport and logistics hub.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Sports",
                title: "Athletics Training and Development Academy",
                description:
                  "County-sponsored academy to nurture young talent and maintain the region's running dominance.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Referral",
                title: "Specialist Surgical Missions at MTRH",
                description:
                  "Hosting international surgeons for advanced procedures and knowledge transfer.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Prevention",
                title: "Non-Communicable Disease (NCD) Screening",
                description:
                  "Mass screening campaigns for hypertension, diabetes, and cancer in urban centers.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Emergency",
                title: "Integrated County Emergency Response Center",
                description:
                  "A centralized hub coordinating fire, ambulance, and police services for faster response.",
                image:
                  "https://images.unsplash.com/photo-1616434451000-24458f237191?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- ELGEYO MARAKWET COUNTY ---
      {
        name: "Elgeyo Marakwet",
        description:
          "Known for the scenic Kerio Valley escarpment, rich culture, and being a training ground for champion long-distance athletes.",
        image:
          "https://images.unsplash.com/photo-1596200213123-080c8a8167f1?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Sports",
                title: "New International Athletes Training Center",
                description:
                  "Construction begins on a high-altitude, world-class training facility in Iten.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Infrastructure",
                title: "Kerio Valley Tourism Circuit Roads Upgrade",
                description:
                  "Improving access roads to scenic viewpoints and cultural sites along the escarpment.",
                image:
                  "https://images.unsplash.com/photo-1615566085189-943e80f970d4?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agriculture",
                title: "Mango and Citrus Production Boost",
                description:
                  "Farmers in the Kerio Valley receive training on commercial high-value fruit farming.",
                image:
                  "https://images.unsplash.com/photo-1502482393282-e56598e35ef7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Sports",
                title: "County Athlete Welfare Fund",
                description:
                  "Fund established to support champion runners with medical care and post-career financial planning.",
                image:
                  "https://images.unsplash.com/photo-1526628953185-ee8ac968c92a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Health",
                title: "Mobile Dental and Eye Clinics",
                description:
                  "Specialized mobile units deployed to provide essential oral and visual healthcare to rural residents.",
                image:
                  "https://images.unsplash.com/photo-1559839914-1cb9d0607996?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Admin",
                title: "Digitizing Land Records for Clarity",
                description:
                  "A project to modernize land documentation to reduce disputes and improve security.",
                image:
                  "https://images.unsplash.com/photo-1521295914565-d064af9235e2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Sports Tourism",
                title: "Athlete Recovery and Physiotherapy Centers",
                description:
                  "Investment in specialized sports medicine and high-altitude recovery facilities.",
                image:
                  "https://images.unsplash.com/photo-1542884784-fa6d7c711a76?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Horticulture",
                title: "Mango Pulp and Juice Processing",
                description:
                  "Opportunities in processing Kerio Valley fruits for the urban and export markets.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Tourism",
                title: "Paragliding and Adventure Sports Lodges",
                description:
                  "Private sector development of high-thrill adventure tourism along the escarpment.",
                image:
                  "https://images.unsplash.com/photo-1599394676643-d34e9e0996f0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Sports-Tech",
                title: "Wearable Tech Integration in Training",
                description:
                  "Local academies adopt modern digital tools for performance tracking and analysis.",
                image:
                  "https://images.unsplash.com/photo-1552581234-26160f608093?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Connectivity",
                title: "Expansion of Fiber Optic Network to Sub-counties",
                description:
                  "Laying new cables to bring high-speed internet to Iten and Kapcherop.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agri-Tech",
                title: "Escarpment Slope Monitoring System",
                description:
                  "Using sensors and IoT to detect early signs of landslides and issue warnings.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Apparel",
                title: "Sports and Athleisure Wear Manufacturing",
                description:
                  "Local factory producing quality training gear and clothing for athletes.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Food",
                title: "Energy Bar and Nutrition Supplement Production",
                description:
                  "New venture specializing in food products tailored for endurance athletes.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Building",
                title: "Local Stone and Quarry Products",
                description:
                  "Manufacturing quality building blocks and aggregates from local quarry resources.",
                image:
                  "https://images.unsplash.com/photo-1558913926-d98c17b01859?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Elgeyo Marakwet",
            items: [
              {
                category: "Higher Ed",
                title: "Sports Management Degree Program Launch",
                description:
                  "University satellite campus introduces degree in sports science and management.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "TVET",
                title: "Hospitality and Tour Guide Certification",
                description:
                  "Technical training for careers in the growing tourism and adventure sports sector.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Primary",
                title: "Digital Tablets for Primary School Pupils",
                description:
                  "Government program to integrate digital learning tools into early childhood education.",
                image:
                  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Specialized",
                title: "Physiotherapy and Sports Medicine Clinic",
                description:
                  "Establishment of a specialized facility to treat common athletic injuries.",
                image:
                  "https://images.unsplash.com/photo-1542884784-fa6d7c711a76?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Referral",
                title: "Iten County Referral Hospital Upgrade",
                description:
                  "Improving infrastructure and equipment for trauma and emergency care.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Prevention",
                title: "Nutrition Education for Athletes and Public",
                description:
                  "Campaign focusing on balanced diets and healthy eating habits to optimize performance and health.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- NANDI COUNTY ---
      {
        name: "Nandi",
        description:
          "Known as the 'Land of Champions' for producing legendary athletes, with vast tea plantations and dairy farming.",
        image:
          "https://images.unsplash.com/photo-1541829070744-ce3f56282367?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Agriculture",
                title: "Tea Sector Modernization Program",
                description:
                  "New technology introduced to improve tea processing efficiency and quality for export.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Sports",
                title: "Nandi County Athlete Honors Ceremony",
                description:
                  "Local government celebrates recent international medal winners and announces new scholarship fund.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Development",
                title: "Rural Electrification Project Completed",
                description:
                  "Connecting over 100 new households and small businesses to the national power grid.",
                image:
                  "https://images.unsplash.com/photo-1534438327276-14e530006263?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Dairy",
                title: "Subsidized Artificial Insemination (AI) Services",
                description:
                  "County initiative to upgrade dairy herd genetics for increased milk production.",
                image:
                  "https://images.unsplash.com/photo-1577782559795-c89b88d3d9e0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Health",
                title: "Non-Motorized Transport Safety Campaign",
                description:
                  "Promoting safer cycling and walking paths, especially for athletes and commuters.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Admin",
                title: "Local Government Decentralization",
                description:
                  "Opening new sub-county offices to bring services closer to residents in remote areas.",
                image:
                  "https://images.unsplash.com/photo-1526628953185-ee8ac968c92a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Tea",
                title: "Specialty Tea Packaging and Branding",
                description:
                  "Opportunities to create high-value, branded tea products for niche international markets.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Dairy",
                title: "Cheese and Butter Manufacturing Plant",
                description:
                  "Investment in premium dairy product processing to utilize high-quality local milk.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f048426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Sports Tourism",
                title: "Athlete Training Camp Accommodation",
                description:
                  "Development of modern guesthouses and hotels catering to visiting international athletes.",
                image:
                  "https://images.unsplash.com/photo-1599394676643-d34e9e0996f0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Agri-Tech",
                title: "IoT Sensors for Tea Farm Monitoring",
                description:
                  "Pilot program using soil sensors to optimize irrigation and fertilizer application in tea estates.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Connectivity",
                title: "Free Wi-Fi in Key Trading Centers",
                description:
                  "County initiative to provide public internet access for local businesses and residents.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "FinTech",
                title: "Digital Payment for Milk Collection",
                description:
                  "Mobile payment systems streamline payments to dairy farmers at collection points.",
                image:
                  "https://images.unsplash.com/photo-1627885474661-399587115867?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Dairy",
                title: "Milk Packaging and Bottle Production",
                description:
                  "Local factory producing specialized packaging materials for the rapidly growing dairy industry.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agribusiness",
                title: "Tea Sorting and Grading Machinery Assembly",
                description:
                  "Workshop assembling and servicing machinery used in tea factories.",
                image:
                  "https://images.unsplash.com/photo-1541829070744-ce3f56282367?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Energy",
                title: "Biomass Briquette Production",
                description:
                  "Utilizing agricultural waste (tea and maize husks) to manufacture clean cooking fuel.",
                image:
                  "https://images.unsplash.com/photo-1534438327276-14e530006263?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Nandi",
            items: [
              {
                category: "Sports",
                title: "High-Altitude Sports Science Curriculum",
                description:
                  "University satellite campus launches courses focused on the physiology of endurance running.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "TVET",
                title: "Tea Factory Operations and Maintenance",
                description:
                  "Technical training providing skills for working with modern tea processing machinery.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Health",
                title: "First Aid and Basic Life Support Training",
                description:
                  "Mandatory training for school teachers and sports coaches across the county.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Referral",
                title: "Kapsabet County Referral Hospital Modernization",
                description:
                  "Installation of a new surgical theatre and upgraded wards to handle complex cases.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Specialized",
                title: "Athlete-Specific Medical Checks",
                description:
                  "Regular cardiac and joint health screening for young, aspiring long-distance runners.",
                image:
                  "https://images.unsplash.com/photo-1542884784-fa6d7c711a76?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Outreach",
                title: "Mobile Clinics for Tea Pickers",
                description:
                  "Health teams regularly visit tea estates to provide services to plantation workers and their families.",
                image:
                  "https://images.unsplash.com/photo-1559839914-1cb9d0607996?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- BARINGO COUNTY ---
      {
        name: "Baringo",
        description:
          "Known for Lake Baringo and Lake Bogoria, geothermal potential, and rich Tugen and Pokot culture.",
        image:
          "https://images.unsplash.com/photo-1687461312374-46e4799052c8?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Energy",
                title: "Geothermal Power Plant Development Underway",
                description:
                  "Major investment project begins exploration for clean geothermal energy near Lake Bogoria.",
                image:
                  "https://images.unsplash.com/photo-1534438327276-14e530006263?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Tourism",
                title: "Flamingo Population Returns to Lake Bogoria",
                description:
                  "Environmental conservation efforts pay off with a massive return of the iconic bird species.",
                image:
                  "https://images.unsplash.com/photo-1596200213123-080c8a8167f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agriculture",
                title: "Irrigation Project for Horticulture in Perkerra",
                description:
                  "New irrigation infrastructure supports high-value crops like onions and tomatoes.",
                image:
                  "https://images.unsplash.com/photo-1502482393282-e56598e35ef7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Water",
                title: "Integrated Catchment Management Plan",
                description:
                  "Coordinated effort to manage water resources for domestic use, irrigation, and ecosystem health.",
                image:
                  "https://images.unsplash.com/photo-1633555513813-f94d0c1e8784?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Admin",
                title: "Mobile Enrollment for Elderly Cash Transfer",
                description:
                  "Teams visit remote areas to register eligible senior citizens for government stipends.",
                image:
                  "https://images.unsplash.com/photo-1526628953185-ee8ac968c92a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Security",
                title: "Community Peace and Conflict Resolution Training",
                description:
                  "Workshops focusing on traditional and modern methods to resolve resource-based conflicts.",
                image:
                  "https://images.unsplash.com/photo-1557992927-1c19b6e82813?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Tourism",
                title: "Lake Bogoria Spa and Wellness Resort",
                description:
                  "Investment in health and wellness tourism utilizing the natural hot springs.",
                image:
                  "https://images.unsplash.com/photo-1599394676643-d34e9e0996f0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Energy",
                title: "Geothermal Drill Rig and Maintenance Services",
                description:
                  "Opportunities to supply specialized equipment and services to the geothermal exploration companies.",
                image:
                  "https://images.unsplash.com/photo-1534438327276-14e530006263?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Fisheries",
                title: "Commercial Aquaculture (Fish Farming)",
                description:
                  "Grants available for establishing inland fish farms to supplement Lake Baringo's declining catch.",
                image:
                  "https://images.unsplash.com/photo-1582236966601-382946c98694?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Energy-Tech",
                title: "Geothermal Sensor Networks",
                description:
                  "Using IoT sensors to monitor subsurface heat and pressure for efficient energy extraction.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agri-Tech",
                title: "Digital Irrigation Controllers",
                description:
                  "Deployment of smart systems to manage water usage for horticulture farms efficiently.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Culture",
                title: "Online Archive of Tugen and Pokot Folklore",
                description:
                  "Digital project to preserve and share the region's cultural narratives and music.",
                image:
                  "https://images.unsplash.com/photo-1565342371912-f08915152865?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Energy",
                title: "Geothermal Component Fabrication",
                description:
                  "Local workshop specializing in the repair and manufacturing of high-pressure pipework.",
                image:
                  "https://images.unsplash.com/photo-1541829070744-ce3f56282367?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Horticulture",
                title: "Onion Drying and Powdering Plant",
                description:
                  "Processing perishable horticulture produce into dry goods for long-term storage and markets.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Building",
                title: "Volcanic Ash Building Materials",
                description:
                  "Production of sustainable, low-cost construction materials using locally available volcanic ash.",
                image:
                  "https://images.unsplash.com/photo-1552588329-873d2a0e28f7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Baringo",
            items: [
              {
                category: "TVET",
                title: "Geothermal Technology and Engineering Courses",
                description:
                  "Technical college offers specialized training to prepare youth for energy sector jobs.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Higher Ed",
                title: "Conservation and Wildlife Management Programs",
                description:
                  "University satellite campus focuses on ecosystem health and tourism management.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Primary",
                title: "School Boat Transport Safety Education",
                description:
                  "Training and life jacket provision for children using boats to cross Lake Baringo.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Referral",
                title: "Kabarnet County Referral Hospital Expansion",
                description:
                  "Adding new maternity and emergency units to serve the entire county.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Outreach",
                title: "Mobile Clinics for Remote Islands of Lake Baringo",
                description:
                  "Using boats to deliver regular medical services and supplies to island communities.",
                image:
                  "https://images.unsplash.com/photo-1559839914-1cb9d0607996?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Prevention",
                title: "Waterborne Disease Control Initiative",
                description:
                  "Public health campaigns focusing on safe drinking water and hygiene around the lakes.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- NAKURU COUNTY ---
      {
        name: "Nakuru",
        description:
          "Home to Lake Nakuru National Park and Lake Naivasha, a major agricultural, industrial, and tourism center in the Rift Valley.",
        image:
          "https://images.unsplash.com/photo-1687461312374-46e4799052c8?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Infrastructure",
                title: "Nakuru Industrial Park Attracts New Investors",
                description:
                  "Government announces several large international firms opening manufacturing hubs in the new park.",
                image:
                  "https://images.unsplash.com/photo-1563212624-9c5952f46849?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Tourism",
                title: "Boost in Floriculture Exports via Naivasha",
                description:
                  "Flower farms near Lake Naivasha report record sales driven by European demand.",
                image:
                  "https://images.unsplash.com/photo-1502482393282-e56598e35ef7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Urban",
                title: "Nakuru City Status Transition Plan",
                description:
                  "The county progresses its plans and infrastructure to fully meet requirements for formal city status.",
                image:
                  "https://images.unsplash.com/photo-1584473450220-9f8e6a12b3ed?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Licensing",
                title: "Streamlining Business Permit Renewals",
                description:
                  "Introduction of an online system to simplify and expedite annual trade license renewals.",
                image:
                  "https://images.unsplash.com/photo-1521295914565-d064af9235e2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Health",
                title: "Universal Health Coverage Pilot Success",
                description:
                  "Nakuru County is cited as a model for successful implementation of the UHC program.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Transport",
                title: "Modernization of Nakuru Railway Station",
                description:
                  "The historical station undergoes renovation to handle increased cargo and passenger traffic.",
                image:
                  "https://images.unsplash.com/photo-1564344154817-f27376c7c25a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Industry",
                title: "Investment in Geothermal-Powered Manufacturing",
                description:
                  "Incentives for energy-intensive industries to set up operations using cheaper geothermal power.",
                image:
                  "https://images.unsplash.com/photo-1534438327276-14e530006263?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Horticulture",
                title: "Post-Harvest Processing and Cold Storage",
                description:
                  "High demand for facilities to handle high-value produce from Naivasha and surrounding farms.",
                image:
                  "https://images.unsplash.com/photo-1564344154817-f27376c7c25a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Real Estate",
                title: "Development of Satellite Towns Housing",
                description:
                  "Opportunities in developing planned residential estates near the Industrial Park and major highways.",
                image:
                  "https://images.unsplash.com/photo-1563212624-9c5952f46849?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Health-Tech",
                title: "Digital Patient Record System Rollout",
                description:
                  "County hospitals adopt centralized electronic medical records for improved patient management.",
                image:
                  "https://images.unsplash.com/photo-1542884784-fa6d7c711a76?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agri-Tech",
                title: "Automated Greenhouse Management Systems",
                description:
                  "Encouraging flower farms to adopt sensor-based climate control and irrigation systems.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Tech Hub",
                title: "Nakuru Tech Incubation Center Launch",
                description:
                  "New hub provides co-working space and mentorship for startups focused on industrial automation and logistics.",
                image:
                  "https://images.unsplash.com/photo-1552581234-26160f608093?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Building",
                title: "Steel and Aluminum Fabrication Plants",
                description:
                  "Facilities producing materials for the region's massive industrial and real estate expansion.",
                image:
                  "https://images.unsplash.com/photo-1552588329-873d2a0e28f7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Automotive",
                title: "Vehicle Assembly and Component Production",
                description:
                  "Attracting automakers to set up assembly lines in the Industrial Park.",
                image:
                  "https://images.unsplash.com/photo-1541829070744-ce3f56282367?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Food",
                title: "Dairy and Meat Processing for Export",
                description:
                  "Plants meeting international standards to process meat and milk products.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Nakuru",
            items: [
              {
                category: "University",
                title: "Engineering and Geothermal Technology Departments",
                description:
                  "Egerton University expands technical programs to serve the industrial and energy sectors.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "TVET",
                title: "Horticulture and Floriculture Technical Training",
                description:
                  "Specialized courses in greenhouse management, flower grading, and cold chain maintenance.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Skills",
                title: "Digital Literacy for Industrial Workers",
                description:
                  "Training programs to equip factory workers with basic IT skills for automated processes.",
                image:
                  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Referral",
                title: "Nakuru Level 5 Hospital Specialization",
                description:
                  "Investing in advanced equipment for oncology, cardiology, and kidney care.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Maternal",
                title: "Maternal and Neonatal Mortality Reduction Program",
                description:
                  "County-wide initiative focusing on prenatal care, skilled birth attendance, and post-natal support.",
                image:
                  "https://images.unsplash.com/photo-1576091160550-2173dba99933?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Emergency",
                title: "Naivasha Highway Trauma Response Unit",
                description:
                  "Dedicated ambulance and medical teams to handle emergencies on the busy Nairobi-Nakuru highway.",
                image:
                  "https://images.unsplash.com/photo-1616434451000-24458f237191?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- NAROK COUNTY ---
      {
        name: "Narok",
        description:
          "The gateway to the world-famous Maasai Mara National Reserve, known for the Great Migration and Maasai culture.",
        image:
          "https://images.unsplash.com/photo-1687461312374-46e4799052c8?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Tourism",
                title: "Maasai Mara Great Migration Peak Season Success",
                description:
                  "Reserve records highest-ever gate collection, boosting community conservancy funding.",
                image:
                  "https://images.unsplash.com/photo-1596200213123-080c8a8167f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agriculture",
                title: "Wheat Farming Mechanization Program",
                description:
                  "Subsidized heavy machinery services help large-scale wheat farmers increase efficiency.",
                image:
                  "https://images.unsplash.com/photo-1502482393282-e56598e35ef7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Culture",
                title: "Maasai Cultural Festival and Investment Forum",
                description:
                  "Annual event successfully blends cultural showcase with a forum for tourism investment.",
                image:
                  "https://images.unsplash.com/photo-1565342371912-f08915152865?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Tourism",
                title: "Mara Ecosystem Revenue Sharing Transparency",
                description:
                  "County implements a new digital system for transparent distribution of park fees to local communities.",
                image:
                  "https://images.unsplash.com/photo-1526628953185-ee8ac968c92a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Health",
                title: "Mobile Veterinary Services for Pastoralist Livestock",
                description:
                  "Teams provide free diagnosis and treatment for cattle in conservancy areas.",
                image:
                  "https://images.unsplash.com/photo-1577782559795-c89b88d3d9e0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Admin",
                title: "Land Use Planning and Zoning",
                description:
                  "Developing a master plan to guide responsible development outside the wildlife corridors.",
                image:
                  "https://images.unsplash.com/photo-1521295914565-d064af9235e2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Tourism",
                title: "Luxury Tented Camp and Lodge Development",
                description:
                  "Opportunities in the development of exclusive, eco-friendly accommodation within the conservancies.",
                image:
                  "https://images.unsplash.com/photo-1599394676643-d34e9e0996f0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agribusiness",
                title: "Commercial Hay and Silage Production",
                description:
                  "Investment in producing high-quality fodder for the local livestock and conservancy animals.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Crafts",
                title: "Maasai Jewelry Export Network",
                description:
                  "Establishing a formal network to export authentic beadwork and crafts directly to international retailers.",
                image:
                  "https://images.unsplash.com/photo-1556742502-ec7c9a6331a1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Conservation",
                title: "Anti-Poaching Digital Surveillance",
                description:
                  "Deployment of thermal drones and sensor technology to monitor wildlife corridors.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Tourism-Tech",
                title: "Online Booking and Revenue Management Systems",
                description:
                  "Development of a unified platform for conservancy and park fees collection and booking.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "FinTech",
                title: "Mobile Banking for Lodge Workers",
                description:
                  "Promoting financial inclusion for employees in remote safari camps via mobile money.",
                image:
                  "https://images.unsplash.com/photo-1627885474661-399587115867?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Textile",
                title: "Shuka and Traditional Apparel Production",
                description:
                  "Modern facility to produce the traditional Maasai shuka and other clothing for local and tourist markets.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agribusiness",
                title: "Milling and Flour Fortification Plant",
                description:
                  "Processing locally grown wheat and maize into fortified flour for regional consumption.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Building",
                title: "Eco-Friendly Construction Materials",
                description:
                  "Production of stabilized earth blocks and other sustainable materials for lodge construction.",
                image:
                  "https://images.unsplash.com/photo-1563212624-9c5952f46849?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Narok",
            items: [
              {
                category: "TVET",
                title: "Tourism and Safari Guide Certification",
                description:
                  "Technical college offers specialized courses in wildlife management and professional tour guiding.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Higher Ed",
                title: "Indigenous Knowledge and Languages Studies",
                description:
                  "University satellite campus introduces programs dedicated to preserving and studying Maasai culture.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Girls",
                title: "Girls' Education and Anti-FGM Campaign",
                description:
                  "Increased funding for girl-child education scholarships coupled with community outreach against harmful practices.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Referral",
                title: "Narok County Referral Hospital Upgrade",
                description:
                  "New Accident and Emergency (A&E) department to handle trauma cases from the busy highways and parks.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Outreach",
                title: "Mobile Health Units for Conservancies",
                description:
                  "Medical teams regularly visit remote conservancy communities and safari camp staff.",
                image:
                  "https://images.unsplash.com/photo-1559839914-1cb9d0607996?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Prevention",
                title: "Child and Mother Nutrition Support",
                description:
                  "Focus on reducing malnutrition among young children through supplements and dietary education.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- KAJIADO COUNTY ---
      {
        name: "Kajiado",
        description:
          "Pastoralist traditions, home to Amboseli National Park, and a rapidly urbanizing commuter belt for Nairobi.",
        image:
          "https://images.unsplash.com/photo-1578032311404-88f9e8e5c958?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Infrastructure",
                title: "SGR Phase 2 Freight Station Operational",
                description:
                  "The Standard Gauge Railway station opens for full freight operations, boosting industrial growth.",
                image:
                  "https://images.unsplash.com/photo-1564344154817-f27376c7c25a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Environment",
                title: "Amboseli National Park Water Pipeline Completed",
                description:
                  "New pipeline reduces reliance on groundwater, helping to secure the park's fragile ecosystem.",
                image:
                  "https://images.unsplash.com/photo-1633555513813-f94d0c1e8784?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Real Estate",
                title:
                  "High-Rise Housing Projects in Kitengela and Ongata Rongai",
                description:
                  "Major real estate developers unveil new apartment complexes catering to Nairobi commuters.",
                image:
                  "https://images.unsplash.com/photo-1563212624-9c5952f46849?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Urban",
                title: "Traffic Management and Decongestion Plan",
                description:
                  "County government collaborates with police to ease traffic flow in high-density urban areas.",
                image:
                  "https://images.unsplash.com/photo-1568285590916-1df8ac1f4c7f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Land",
                title: "E-Citizen Land Transaction Portal",
                description:
                  "Digitizing land searches and transfers to improve efficiency and reduce corruption.",
                image:
                  "https://images.unsplash.com/photo-1521295914565-d064af9235e2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Education",
                title: "Bursary Fund for Day Scholars",
                description:
                  "Increased allocation of funds to support students from low-income families in public day schools.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Manufacturing",
                title: "Cement and Gypsum Production Plants",
                description:
                  "Investment sought to utilize local mineral deposits for construction materials.",
                image:
                  "https://images.unsplash.com/photo-1552588329-873d2a0e28f7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Logistics",
                title: "Warehouse and Distribution Centers",
                description:
                  "High demand for storage facilities along the SGR and major highways serving Nairobi.",
                image:
                  "https://images.unsplash.com/photo-1564344154817-f27376c7c25a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Dairy",
                title: "Commercial Milk Bars and Processing",
                description:
                  "Opportunities in the retail and processing of fresh milk from Maasai herds.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Urban-Tech",
                title: "Smart Traffic Light System Pilot",
                description:
                  "Testing AI-powered traffic lights in Kitengela and Ongata Rongai to manage peak hour congestion.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "FinTech",
                title: "Digital Land Payment and Title Verification",
                description:
                  "Utilizing blockchain technology to secure and verify land ownership records.",
                image:
                  "https://images.unsplash.com/photo-1627885474661-399587115867?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agri-Tech",
                title: "Remote Monitoring of Pastoralist Watering Points",
                description:
                  "IoT sensors monitor water tank levels and pump functionality in dry areas.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Building",
                title: "Prefabricated Housing Components Factory",
                description:
                  "Factory producing fast-to-erect components for the affordable housing market.",
                image:
                  "https://images.unsplash.com/photo-1563212624-9c5952f46849?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Textile",
                title: "Apparel Production for Nairobi Market",
                description:
                  "Garment factories producing clothing for Kenya's urban fashion retailers.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Glass",
                title: "Recycled Glass and Bottle Manufacturing",
                description:
                  "Plant utilizing industrial park waste to produce new glass products.",
                image:
                  "https://images.unsplash.com/photo-1552588329-873d2a0e28f7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Kajiado",
            items: [
              {
                category: "TVET",
                title: "Plumbing, Electrical, and Welding Trades Training",
                description:
                  "Courses focused on supplying skilled labor for the booming construction sector.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Higher Ed",
                title: "Logistics and Supply Chain Management Programs",
                description:
                  "University programs to train personnel for jobs in the SGR and freight sectors.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Culture",
                title: "Maasai Language and Cultural Preservation in Schools",
                description:
                  "Curriculum developed to ensure local culture and language are taught in schools.",
                image:
                  "https://images.unsplash.com/photo-1565342371912-f08915152865?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Referral",
                title: "Kajiado Referral Hospital Modernization",
                description:
                  "Upgrade of facilities to handle the increased population from urban sprawl.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Emergency",
                title: "Increased Ambulance Coverage for Commuter Towns",
                description:
                  "New ambulances and trained personnel deployed to improve response times in high-traffic areas.",
                image:
                  "https://images.unsplash.com/photo-1616434451000-24458f237191?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Outreach",
                title: "Health Education for Construction Workers",
                description:
                  "Targeted campaigns focusing on occupational health and safety at construction sites.",
                image:
                  "https://images.unsplash.com/photo-1559839914-1cb9d0607996?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- KERICHO COUNTY ---
      {
        name: "Kericho",
        description:
          "The heart of Kenya's tea-growing industry, known for its lush green hills and high-quality export tea.",
        image:
          "https://images.unsplash.com/photo-1541829070744-ce3f56282367?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Agriculture",
                title: "Tea Auction Prices Hit All-Time High",
                description:
                  "Favorable global demand boosts prices, bringing better returns to local tea farmers.",
                image:
                  "https://images.unsplash.com/photo-1502482393282-e56598e35ef7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Infrastructure",
                title: "Rural Roads Network in Tea Estates Improved",
                description:
                  "All-weather roads upgrade facilitates faster and more efficient transport of tea leaves to factories.",
                image:
                  "https://images.unsplash.com/photo-1615566085189-943e80f970d4?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Economy",
                title: "New Hydro-Power Plant Commissioned",
                description:
                  "Small-scale hydro-plant utilizes river systems to provide clean, reliable power to tea factories.",
                image:
                  "https://images.unsplash.com/photo-1534438327276-14e530006263?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Agriculture",
                title: "Training on Climate-Smart Tea Farming",
                description:
                  "Workshops educate farmers on drought-resistant practices and soil conservation.",
                image:
                  "https://images.unsplash.com/photo-1526628953185-ee8ac968c92a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Health",
                title: "Occupational Health and Safety for Tea Workers",
                description:
                  "Inspections and training programs ensuring safe working environments in factories and estates.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Admin",
                title: "Land Dispute Resolution Committee Formed",
                description:
                  "Specialized committee to fast-track resolution of land boundary conflicts within tea zones.",
                image:
                  "https://images.unsplash.com/photo-1521295914565-d064af9235e2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Tea",
                title: "Value Addition in Specialty Tea Processing",
                description:
                  "Investment in machines for green tea, white tea, and herbal tea blending.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Logistics",
                title: "Tea Export Warehousing and Cold Storage",
                description:
                  "High demand for specialized climate-controlled storage for processed tea prior to export.",
                image:
                  "https://images.unsplash.com/photo-1564344154817-f27376c7c25a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Tourism",
                title: "Tea Tourism and Farm Stay Development",
                description:
                  "Opportunities to convert sections of tea estates into tourist accommodation and experiential tours.",
                image:
                  "https://images.unsplash.com/photo-1599394676643-d34e9e0996f0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Agri-Tech",
                title: "Automated Tea Plucking Robots Trial",
                description:
                  "Testing drone and small robotic systems for precision tea leaf harvesting.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "FinTech",
                title: "Digital Payment for Tea Farmers' Bonuses",
                description:
                  "Mobile money platforms adopted to ensure instant and secure payment of annual bonuses.",
                image:
                  "https://images.unsplash.com/photo-1627885474661-399587115867?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Data",
                title: "Tea Factory Energy Monitoring System",
                description:
                  "IoT devices track energy usage in factories to minimize waste and optimize efficiency.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Tea",
                title: "Tea Bag and Packaging Production",
                description:
                  "Factory specializing in high-quality tea bags and customized packaging for export.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Energy",
                title: "Biomass and Wood Pellet Manufacturing",
                description:
                  "Producing clean fuel from wood and agricultural waste to power tea processing boilers.",
                image:
                  "https://images.unsplash.com/photo-1534438327276-14e530006263?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Food",
                title: "Dairy and Meat Processing Plant",
                description:
                  "Processing milk and livestock from the surrounding dairy and beef farms.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Kericho",
            items: [
              {
                category: "TVET",
                title: "Tea Processing and Factory Automation Skills",
                description:
                  "Technical college offers specialized courses in tea engineering and process control.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "University",
                title: "Agribusiness Management Programs",
                description:
                  "University satellite campus focuses on the business and export management of tea and dairy.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Primary",
                title: "Child Labor Prevention Education",
                description:
                  "Targeted programs to ensure children of tea workers remain in school and do not work in the fields.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Referral",
                title: "Kericho County Referral Hospital Upgrade",
                description:
                  "New burns unit and expanded surgical facilities to treat industrial and domestic accidents.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Outreach",
                title: "Mobile Clinics for Tea Estate Workers",
                description:
                  "Regular health screening and preventative care delivered to workers' housing compounds.",
                image:
                  "https://images.unsplash.com/photo-1559839914-1cb9d0607996?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Prevention",
                title: "Respiratory Health Campaign",
                description:
                  "Focus on reducing airborne diseases caused by dust and processing fumes in factories.",
                image:
                  "https://images.unsplash.com/photo-1542884784-fa6d7c711a76?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- BOMMET COUNTY ---
      {
        name: "Bomet",
        description:
          "Neighboring Kericho, known for its extensive tea farming, dairy production, and a strong agricultural economy.",
        image:
          "https://images.unsplash.com/photo-1541829070744-ce3f56282367?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Agriculture",
                title: "Bomet Dairy Farmers Achieve Record Earnings",
                description:
                  "Improved co-operative management and higher milk prices boost farmer income.",
                image:
                  "https://images.unsplash.com/photo-1502482393282-e56598e35ef7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Infrastructure",
                title: "New Bridge Over Mara River Completed",
                description:
                  "Critical infrastructure improves connectivity and market access for remote sub-counties.",
                image:
                  "https://images.unsplash.com/photo-1615566085189-943e80f970d4?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Development",
                title: "Youth Employment Program in Agribusiness",
                description:
                  "County government launches training and financing for youth entering the farming value chain.",
                image:
                  "https://images.unsplash.com/photo-1596496461413-546114a2f2dd?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Dairy",
                title: "Subsidized Animal Health and Nutrition Services",
                description:
                  "Providing affordable vet services and high-quality mineral supplements to dairy farmers.",
                image:
                  "https://images.unsplash.com/photo-1577782559795-c89b88d3d9e0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Admin",
                title: "E-Payment for Market Stall Fees",
                description:
                  "Digitization of market fee collection improves transparency and efficiency for traders.",
                image:
                  "https://images.unsplash.com/photo-1526628953185-ee8ac968c92a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Water",
                title: "Small-Scale Water Dam Construction",
                description:
                  "Community-based projects to build small water reservoirs for irrigation and domestic use.",
                image:
                  "https://images.unsplash.com/photo-1633555513813-f94d0c1e8784?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Dairy",
                title: "Milk Collection and Cooling Centers Network",
                description:
                  "Investment in new, decentralized cooling centers to reduce milk spoilage in transit.",
                image:
                  "https://images.unsplash.com/photo-1564344154817-f27376c7c25a?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agribusiness",
                title: "Fertilizer and Input Supply Franchises",
                description:
                  "Opportunities for setting up retail and distribution centers for certified farm inputs.",
                image:
                  "https://images.unsplash.com/photo-1556742502-ec7c9a6331a1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Tea",
                title: "Specialty Tea Export Brokerage",
                description:
                  "Developing local brokerage services to connect smallholder tea farmers directly to international buyers.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Agri-Tech",
                title: "Automated Milking and Quality Testing",
                description:
                  "Pilot program introducing modern, small-scale automated milking equipment to co-operatives.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "FinTech",
                title: "Mobile Micro-Loan Platform for Farmers",
                description:
                  "Digital lending app offers short-term credit to cover farming expenses between harvests.",
                image:
                  "https://images.unsplash.com/photo-1627885474661-399587115867?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Connectivity",
                title: "Free Public Wi-Fi in Bomet Town Square",
                description:
                  "Providing internet access to boost e-commerce and digital services usage.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Dairy",
                title: "Yoghurt and Cultured Milk Production Plant",
                description:
                  "Facility producing value-added dairy products for the local and regional market.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Energy",
                title: "Biogas Digester and Appliance Assembly",
                description:
                  "Local workshop assembling small biogas systems for rural households using cow dung.",
                image:
                  "https://images.unsplash.com/photo-1534438327276-14e530006263?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agribusiness",
                title: "Farm Tool and Dairy Equipment Repair",
                description:
                  "Skilled technicians and workshops specializing in agricultural machinery maintenance.",
                image:
                  "https://images.unsplash.com/photo-1541829070744-ce3f56282367?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Bomet",
            items: [
              {
                category: "TVET",
                title:
                  "Agribusiness Entrepreneurship and Co-operative Management",
                description:
                  "Technical college courses focused on the business side of tea and dairy farming.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Higher Ed",
                title: "Agriculture and Rural Development Programs",
                description:
                  "University satellite campus focuses on sustainable farming practices and local food systems.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Primary",
                title: "STEM Education Outreach to Rural Schools",
                description:
                  "Mobile labs and teacher training to improve science and math education.",
                image:
                  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Referral",
                title: "Bomet County Referral Hospital Upgrade",
                description:
                  "Expansion of services, including new pediatric and geriatric care units.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Maternal",
                title: "Free Maternity Service Access",
                description:
                  "Ensuring all expectant mothers can access free, skilled care at health facilities.",
                image:
                  "https://images.unsplash.com/photo-1576091160550-2173dba99933?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Prevention",
                title: "Water and Sanitation Hygiene (WASH) Campaign",
                description:
                  "Community health education focused on clean water access and latrine usage.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
      // --- LAIKIPIA COUNTY ---
      {
        name: "Laikipia",
        description:
          "Famous for its wildlife conservancies, high-end tourism, ranching, and the presence of Mt. Kenya's western slopes.",
        image:
          "https://images.unsplash.com/photo-1687461312374-46e4799052c8?w=900&auto=format&fit=crop&q=60",
        sections: [
          {
            title: "Latest News & Updates",
            items: [
              {
                category: "Tourism",
                title: "Rhino Conservation Success in Conservancies",
                description:
                  "Laikipia's private conservancies report a significant increase in black and white rhino populations.",
                image:
                  "https://images.unsplash.com/photo-1596200213123-080c8a8167f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Security",
                title: "New Rapid Response Units for Ranch Security",
                description:
                  "Enhanced security measures deployed to protect livestock and conservancy land.",
                image:
                  "https://images.unsplash.com/photo-1568285590916-1df8ac1f4c7f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agriculture",
                title: "Commercial Wheat and Barley Production Boom",
                description:
                  "Farmers on the plateau benefit from modern dry-land farming techniques.",
                image:
                  "https://images.unsplash.com/photo-1502482393282-e56598e35ef7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Government Services",
            items: [
              {
                category: "Water",
                title: "Nanyuki River Water Management Authority Formed",
                description:
                  "New authority to regulate water use and resolve conflicts between farmers and urban users.",
                image:
                  "https://images.unsplash.com/photo-1633555513813-f94d0c1e8784?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Land",
                title: "Subsidized Fencing and Boundary Marking Program",
                description:
                  "County support for small-scale farmers to secure their land and prevent wildlife intrusion.",
                image:
                  "https://images.unsplash.com/photo-1521295914565-d064af9235e2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Health",
                title: "Emergency Air Evacuation Service Partnership",
                description:
                  "Partnership with private air ambulance services for rapid medical evacuation from remote conservancies.",
                image:
                  "https://images.unsplash.com/photo-1616434451000-24458f237191?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Business Opportunities",
            items: [
              {
                category: "Tourism",
                title: "Boutique Eco-Lodge Development near Ol Pejeta",
                description:
                  "Investment in exclusive, high-yield tourism experiences focused on conservation and luxury.",
                image:
                  "https://images.unsplash.com/photo-1599394676643-d34e9e0996f0?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agribusiness",
                title: "Processing and Packaging of Beef and Mutton",
                description:
                  "Facility to process high-quality ranch meat for supply to Nairobi and export markets.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Renewables",
                title: "Solar and Hydropower Mini-Grid Investment",
                description:
                  "Private sector development of localized power grids to serve conservancies and ranches.",
                image:
                  "https://images.unsplash.com/photo-1534438327276-14e530006263?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Technology & Innovation",
            items: [
              {
                category: "Conservation",
                title: "Digital Ranger Patrol Monitoring System",
                description:
                  "Using GPS and mobile apps to track ranger movements and increase security effectiveness.",
                image:
                  "https://images.unsplash.com/photo-1510467554580-c1157159d3e8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agri-Tech",
                title: "Precision Ranching and Water Monitoring",
                description:
                  "Deployment of smart tags and remote cameras for efficient livestock management.",
                image:
                  "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Tech Hub",
                title: "Nanyuki Innovation Center for Tourism Tech",
                description:
                  "Supporting startups that develop digital tools for wildlife viewing and booking systems.",
                image:
                  "https://images.unsplash.com/photo-1552581234-26160f608093?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Manufacturing Sector",
            items: [
              {
                category: "Apparel",
                title: "Ranger and Safari Uniform Production",
                description:
                  "Factory specializing in durable, high-quality gear for conservancy staff and tourists.",
                image:
                  "https://images.unsplash.com/photo-1517724391673-c6c72e2764b8?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Agribusiness",
                title: "Veterinary Medicine and Supplement Production",
                description:
                  "Plant producing specialized animal health products for ranching and dairy farms.",
                image:
                  "https://images.unsplash.com/photo-1520698116345-31f088426d04?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Building",
                title:
                  "Timber and Log Processing from Sustainably Managed Forests",
                description:
                  "Local mills producing quality timber for construction, adhering to environmental standards.",
                image:
                  "https://images.unsplash.com/photo-1552588329-873d2a0e28f7?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Education in Laikipia",
            items: [
              {
                category: "University",
                title: "Wildlife Conservation and Tourism Management Programs",
                description:
                  "Laikipia University expands its degree offerings focused on the region's main economic pillars.",
                image:
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "TVET",
                title: "Game Ranger and Field Guide Training Academy",
                description:
                  "Technical college provides professional training for conservancy employment.",
                image:
                  "https://images.unsplash.com/photo-1551817926-728b9d883017?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Skills",
                title: "Fire Safety and Disaster Management Training",
                description:
                  "Mandatory training for all ranch and lodge staff to manage wildfire and other emergencies.",
                image:
                  "https://images.unsplash.com/photo-1541829070744-ce3f56282367?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
          {
            title: "Healthcare Services",
            items: [
              {
                category: "Referral",
                title: "Nanyuki County Referral Hospital Upgrade",
                description:
                  "Installation of specialized trauma and burns units to support the military and tourism sectors.",
                image:
                  "https://images.unsplash.com/photo-1584982633391-5364405a811c?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Outreach",
                title: "Health Camps for Conservancy Communities",
                description:
                  "Medical teams visit communities bordering conservancies to provide essential care and screening.",
                image:
                  "https://images.unsplash.com/photo-1559839914-1cb9d0607996?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
              {
                category: "Prevention",
                title: "Zoonotic Disease Control Program",
                description:
                  "Collaborative effort between human and animal health sectors to manage diseases transmitted from livestock and wildlife.",
                image:
                  "https://images.unsplash.com/photo-1579684385137-9759323f494f?w=400&auto=format&fit=crop&q=80&crop=faces",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "lake",
    title: "Lake Region",
    longTitle: "Harnessing Potential in Lake Region",
    description:
      "Centered around the magnificent Lake Victoria, this region thrives with fishing communities, vibrant markets, cultures influenced by the lake's bounty.",
    descriptionLong:
      "The Lake Region is an economic and cultural powerhouse anchored by Lake Victoria. It is home to diverse communities whose livelihoods revolve around fishing, agriculture, and trade. With its bustling markets, rich traditions, and expanding infrastructure, the Lake Region continues to be a center of innovation and resilience.",
    image: LakeRegionImage,
    counties: [
      {
        name: "Kakamega",
        description: "Kakamega Forest and rich agriculture.",
        image: "",
      },
      {
        name: "Vihiga",
        description: "Known for agriculture and culture.",
        image: "",
      },
      {
        name: "Bungoma",
        description: "Famous for Mt. Elgon and agriculture.",
        image: "",
      },
      { name: "Busia", description: "Border trade with Uganda.", image: "" },
      { name: "Siaya", description: "Fishing and vibrant culture.", image: "" },
      { name: "Kisumu", description: "Port city on Lake Victoria.", image: "" },
      {
        name: "Homa Bay",
        description: "Fishing hub along Lake Victoria.",
        image: "",
      },
      { name: "Migori", description: "Agriculture and mining.", image: "" },
      {
        name: "Kisii",
        description: "Banana farming and soapstone carvings.",
        image: "",
      },
      { name: "Nyamira", description: "Tea and banana farming.", image: "" },
    ],
  },
  {
    id: "mountain",
    title: "Mountain Region",
    longTitle: "Building Prosperity in Mountain Region",
    description:
      "Dominated by the iconic Mount Kenya, this region boasts lush highlands, fertile farmlands producing tea and coffee, and cool climates.",
    descriptionLong:
      "The Mountain Region is known for its breathtaking landscapes, fertile soils, and diverse agricultural activities. It is a hub for tea and coffee production, dairy farming, and cultural heritage. With Mount Kenya standing tall, this region symbolizes both natural beauty and economic strength.",
    image: MountainRegionImage,
    counties: [
      {
        name: "Meru",
        description: "Agriculture and Mt. Kenya gateway.",
        image: "",
      },
      {
        name: "Tharaka-Nithi",
        description: "Known for farming and culture.",
        image: "",
      },
      { name: "Embu", description: "Agriculture and culture.", image: "" },
      {
        name: "Kitui",
        description: "Semi-arid but rich in resources.",
        image: "",
      },
      {
        name: "Machakos",
        description: "Growing urban and agricultural hub.",
        image: "",
      },
      { name: "Makueni", description: "Known for mango farming.", image: "" },
      {
        name: "Nyandarua",
        description: "Dairy farming and agriculture.",
        image: "",
      },
      { name: "Nyeri", description: "Mt. Kenya and tea/coffee.", image: "" },
      { name: "Kirinyaga", description: "Rich in rice and coffee.", image: "" },
      { name: "Murang’a", description: "Agricultural county.", image: "" },
      {
        name: "Kiambu",
        description: "Close to Nairobi, industry and farming.",
        image: "",
      },
      {
        name: "Laikipia",
        description: "Wildlife and conservancies.",
        image: "",
      },
    ],
  },
  {
    id: "coast",
    title: "Coast Region",
    longTitle: "Transforming Trade & Tourism in Coast Region",
    description:
      "Kenya's renowned coastline, featuring pristine beaches, historical Swahili towns, and marine life. A tropical paradise perfect for relaxation and adventure.",
    descriptionLong:
      "The Coast Region is a gateway to Kenya’s cultural and historical heritage, marked by centuries of Swahili civilization. With turquoise waters, coral reefs, and sandy beaches, it is a global tourist destination. Beyond tourism, it serves as an economic hub due to the Port of Mombasa, which connects Kenya to international trade.",
    image: CoastRegionImage,
    counties: [
      {
        name: "Mombasa",
        description: "Kenya’s main port and tourist hub.",
        image: "",
      },
      {
        name: "Kwale",
        description: "Diani Beach and coastal tourism.",
        image: "",
      },
      {
        name: "Kilifi",
        description: "Rich in culture and tourism.",
        image: "",
      },
      {
        name: "Tana River",
        description: "Hola town, agriculture and wildlife.",
        image: "",
      },
      { name: "Lamu", description: "Historic Swahili town.", image: "" },
      {
        name: "Taita/Taveta",
        description: "Tsavo National Park and agriculture.",
        image: "",
      },
    ],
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
          "Northern Region":
            "https://www.google.com/search?q=Northern+Region+company+registration+Kenya",
          "Nairobi Region":
            "https://www.google.com/search?q=Nairobi+Region+company+registration+Kenya",
          "Rift Valley Region":
            "https://www.google.com/search?q=Rift+Valley+Region+company+registration+Kenya",
          "Lake Region":
            "https://www.google.com/search?q=Lake+Region+company+registration+Kenya",
          "Mountain Region":
            "https://www.google.com/search?q=Mountain+Region+company+registration+Kenya",
          "Coast Region":
            "https://www.google.com/search?q=Coast+Region+company+registration+Kenya",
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
    {
      title: "Literacy Rate",
      value: "85%",
      description: "Adult Literacy rate in the country.",
      icon: "📖",
    },
    {
      title: "Student Enrollment",
      value: "500K+",
      description: "Total students across all levels.",
      icon: "🧑‍🎓",
    },
    {
      title: "Institutions",
      value: "1.2K",
      description: "Primary & Secondary Education.",
      icon: "🏫",
    },
    {
      title: "Higher Education Grads",
      value: "50K/Yr",
      description: "Graduates annually.",
      icon: "🎓",
    },
  ],
  "Nairobi Region": [
    {
      title: "Literacy Rate",
      value: "92%",
      description: "Adult Literacy rate in Nairobi.",
      icon: "📖",
    },
    {
      title: "Student Enrollment",
      value: "120K+",
      description: "Students across all levels.",
      icon: "🧑‍🎓",
    },
    {
      title: "Institutions",
      value: "350",
      description: "Primary & Secondary Education.",
      icon: "🏫",
    },
    {
      title: "Higher Education Grads",
      value: "10K/Yr",
      description: "Graduates annually.",
      icon: "🎓",
    },
  ],
  "Northern Region": [
    {
      title: "Literacy Rate",
      value: "75%",
      description: "Adult Literacy rate in Northern Region.",
      icon: "📖",
    },
    {
      title: "Student Enrollment",
      value: "60K+",
      description: "Students across all levels.",
      icon: "🧑‍🎓",
    },
    {
      title: "Institutions",
      value: "200",
      description: "Primary & Secondary Education.",
      icon: "🏫",
    },
    {
      title: "Higher Education Grads",
      value: "5K/Yr",
      description: "Graduates annually.",
      icon: "🎓",
    },
  ],
};

//Education Cards

// Institutions data by region
export const institutionsData = {
  "Nairobi Region": [
    {
      image:
        "https://images.unsplash.com/photo-1720608594472-bc29045eef28?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UmlmdCUyMFZhbGxleSUyMFVuaXZlcnNpdHklMjBrZW55YXxlbnwwfHwwfHx8MA%3D%3D",
      name: "Technical University of Kenya",
      type: "Technical Uni",
      city: "Nairobi Region",
      description:
        "Specializes in technical and vocational training, bridging knowledge with industry needs.",
    },
  ],
  "Northern Region": [
    {
      image:
        "https://images.unsplash.com/photo-1635041151194-c7c41104e9b1?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D",
      name: "US Inter-National University",
      type: "International Uni",
      city: "Northern Region",
      description:
        "Provides American-style higher education with international student and global perspective.",
    },
  ],
  "Rift Valley Region": [
    {
      image:
        "https://images.unsplash.com/photo-1720608594472-bc29045eef28?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UmlmdCUyMFZhbGxleSUyMFVuaXZlcnNpdHklMjBLZW55YXxlbnwwfHwwfHx8MA%3D%3D",
      name: "Rift Valley University",
      type: "Public University",
      city: "Rift Valley Region",
      description:
        "Focuses on research and innovation in sciences and technology.",
    },
  ],
  "Lake Region": [
    {
      image:
        "https://plus.unsplash.com/premium_photo-1753795570752-aea0653f51b4?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TGFrZSUyMFJlZ2lvbiUyMENvbGxlZ2UlMjBrZW55YXxlbnwwfHwwfHx8MA%3D%3D",
      name: "Lake Region College",
      type: "Technical College",
      city: "Lake Region",
      description:
        "Offers vocational and technical programs for regional development.",
    },
  ],
  "Mountain Region": [
    {
      image:
        "https://images.unsplash.com/photo-1635821620693-b6863c79db72?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW91bnRhaW4lMjBjb2xsZWdlfGVufDB8fDB8fHww",
      name: "Mountain Institute",
      type: "Private University",
      city: "Mountain Region",
      description: "Known for agriculture and environmental studies.",
    },
  ],
  "Coast Region": [
    {
      image:
        "https://images.unsplash.com/photo-1708798505385-df046f092c49?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Q29hc3QlMjBVbml2ZXJzaXR5a2VueWF8ZW58MHx8MHx8fDA%3D",
      name: "Coast University",
      type: "Coast Region",
      city: "Mombasa",
      description:
        "Offers maritime and business programs, serving the coastal region.",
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
    description:
      "Implementing advanced telemedicine platforms and electronic health records to improve accessibility and efficiency across all healthcare facilities in Kenya.",
  },
  {
    title: "Infrastructure Expansion",
    description:
      "Investing in the construction of new regional hospitals and upgrading existing medical centers to enhance capacity and specialized service delivery.",
  },
  {
    title: "Preventive Care Initiatives",
    description:
      "Launching nationwide campaigns focused on disease prevention, health education, and promotion of healthy lifestyles to reduce the burden of chronic illnesses.",
  },
  {
    title: "Medical Research & Innovation",
    description:
      "Fostering a culture of research and innovation through funding and partnerships to develop local solutions for pressing health challenges and improve patient outcomes.",
  },
  {
    title: "Access to Affordable Medicines",
    description:
      "Expanding pharmaceutical manufacturing, improving distribution systems, and supporting local innovation to make medicines and treatments affordable for every Kenyan.",
  },
  {
    title: "Workforce Development",
    description:
      "Strengthening the skills and capacity of healthcare professionals through training, mentorship, and modern curriculum updates to ensure quality care delivery across counties.",
  },
];

//Agriculture

export const Agriculturehighlights = [
  {
    category: "Market Size",
    value: "$15 Billion+",
    description: "Estimated annual value of agricultural production.",
  },
  {
    category: "Growth Rate",
    value: "4.5%",
    description: "Projected 5.3% GDP growth in 2024.",
  },
  {
    category: "Key Exports",
    value: "Tea ,Coffee",
    description: "Dominant agricultural exports from Kenya",
  },
  {
    category: "Land Under Cultivation",
    value: "8 M Acers",
    description: "Arable Land available for farming activities",
  },
];
export const opportunityData = [
  {
    title: "Investment Process and Requirements",
    description:
      "The agriculture sector in Nakuru County is experiencing significant growth driven by increasing demand for high-value crops, dairy products, and poultry. Key trends include adoption of modern farming techniques like greenhouse and precision irrigation techniques, and increased investment in post-harvest processing facilities. Organic farming is also gaining traction, offering premium market opportunities.",
    imageUrl:
      "https://images.unsplash.com/photo-1561451518-165c4648554f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fEludmVzdG1lbnQlMjBQcm9jZXNzJTIwYW5kJTIwUmVxdWlyZW1lbnRzJTIwaW4lMjBhZ3JpY3VsdHVyZSUyMGtlbnlhJTIwODAwKjQwMCUyMHNpemV8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Investment Process and Requirements",
    description:
      "The Kenyan government, through the Ministry of Agriculture, Livestock, Fisheries and Cooperatives, has implemented several policies to aid and investment. These include tax holidays for agri-processing firms, duty exemptions on imported agricultural machinery, and provision of research and development grants. Special economic zones (SEZs) are also being established, offering incentives for these groups.",
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1723809777196-58d795664f7c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTZ8fGJ1c2luZXNzJTIwbWVldGluZ3MlMjBpbiUyMGtlbnlhfGVufDB8fDB8fHww",
  },
  {
    title: "Investment Process and Requirements",
    description:
      "Investing in Nakuru's agriculture sector involves several steps, starting with business registration with the Registrar of Companies, obtaining necessary licenses from the relevant authorities, and complying with land use and environmental regulations. For guidance, detailed guidelines are available from the Kenya Investment Authority (KIA).",
    imageUrl:
      "https://images.unsplash.com/photo-1675756261486-09bd1e0f6c8a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGludmVzdG1lbnRzJTIwaW4lMjBrZW55YSUyMDgwMCo0MDAlMjBzaXplfGVufDB8MHwwfHx8Mg%3D%3D",
  },
  {
    title: "Investment Process and Requirements",
    description:
      "Nakuru County boasts numerous agricultural success stories. For instance, 'Green Harvest Farms' saw a 300% increase in yield after adopting greenhouse technology and hydroponics systems. The 'Lakeview Dairy Cooperative', a cooperative run by local farmers, witnessed a 50% increase in milk production in just one year with private investment, now supplying milk products across the region and creating over 500 jobs.",
    imageUrl:
      "https://images.unsplash.com/photo-1685023620523-9c726f2c499b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGFncmljdWx0dXJlaW4lMjBrZW55YSUyMDgwMCo0MDAlMjBzaXplfGVufDB8MHwwfHx8Mg%3D%3D",
  },
];

//Tourism
export const culturalData = [
  {
    category:
      "From majestic mountains to serene coastlines, Kenya offers unparalleled adventure for every explorer. Uncover hidden gems and create unforgettable memories.",
    title: "Safari Expeditions",
    description:
      "Embark on an epic safari to witness the Big Five in their natural habitat.",
    imageUrl:
      "https://images.unsplash.com/photo-1709403229285-35ed7d88a79b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FmYXJpJTIwZXhwZWRpdGlvbnMlMjBrZW55YXxlbnwwfDB8MHx8fDI%3D",
  },
  {
    category:
      "From majestic mountains to serene coastlines, Kenya offers unparalleled adventure for every explorer. Uncover hidden gems and create unforgettable memories.",
    title: "Mount Kenya Trekking",
    description:
      "Conquer Africa's second-highest peak and enjoy breathtaking views.",
    imageUrl:
      "https://images.unsplash.com/photo-1659379689922-74f78efb2625?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TW91bnQlMjBLZW55YSUyMFRyZWtraW5nfGVufDB8MHwwfHx8Mg%3D%3D",
  },
  {
    category:
      "From majestic mountains to serene coastlines, Kenya offers unparalleled adventure for every explorer. Uncover hidden gems and create unforgettable memories.",
    title: "Diani Beach & Watersports",
    description:
      "Relax on pristine white sands or dive into exhilarating ocean adventures.",
    imageUrl:
      "https://images.unsplash.com/photo-1673609497646-4026c212fcdc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RGlhbmklMjBCZWFjaCUyMCUyNiUyMFdhdGVyc3BvcnRzfGVufDB8MHwwfHx8Mg%3D%3D",
  },
  {
    category:
      "From majestic mountains to serene coastlines, Kenya offers unparalleled adventure for every explorer. Uncover hidden gems and create unforgettable memories.",
    title: "Great Rift Valley Exploration",
    description:
      "Discover the geological marvels and diverse landscapes of the Rift Valley.",
    imageUrl:
      "https://images.unsplash.com/photo-1535338881181-3646e5ab2ee2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8R3JlYXQlMjBSaWZ0JTIwVmFsbGV5JTIwRXhwbG9yYXRpb258ZW58MHwwfDB8fHwy",
  },
  {
    category:
      "Immerse yourself in the diverse cultural tapestry of Kenya, where ancient customs meet modern artistry. Discover the heart and soul of its people.",
    title: "Swahili Heritage",
    description:
      "Explore the ancient coastal towns and rich Islamic influences of the Swahili.",
    imageUrl:
      "https://images.unsplash.com/photo-1682681611078-2ba8a6f6e0fa?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8U3dhaGlsaSUyMEhlcml0YWdlfGVufDB8MHwwfHx8Mg%3D%3D",
  },
  {
    category:
      "Immerse yourself in the diverse cultural tapestry of Kenya, where ancient customs meet modern artistry. Discover the heart and soul of its people.",
    title: "Kenyan Festivals",
    description:
      "Join the celebrations, experiencing the vibrant music, dance, and food of local festivals.",
    imageUrl:
      "https://images.unsplash.com/photo-1639198619528-e824d5a2f4ba?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8S2VueWFuJTIwRmVzdGl2YWxzfGVufDB8MHwwfHx8Mg%3D%3D",
  },
  {
    category:
      "Immerse yourself in the diverse cultural tapestry of Kenya, where ancient customs meet modern artistry. Discover the heart and soul of its people.",
    title: "Music and Dance",
    description:
      "Feel the rhythm of Kenya through its diverse musical styles and energetic dance forms.",
    imageUrl:
      "https://images.unsplash.com/photo-1714738045959-3bd0634bdce2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fE11c2ljJTIwYW5kJTIwRGFuY2UlMjBrZW55YXxlbnwwfDB8MHx8fDI%3D",
  },
  {
    category:
      "Immerse yourself in the diverse cultural tapestry of Kenya, where ancient customs meet modern artistry. Discover the heart and soul of its people.",
    title: "Traditional Art & Crafts",
    description:
      "Discover exquisite hand-made crafts, from intricate carvings to colorful beadwork.",
    imageUrl:
      "https://images.unsplash.com/photo-1624791469834-9a0f742f78e5?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8VHJhZGl0aW9uYWwlMjBBcnQlMjAlMjYlMjBDcmFmdHMlMjBrZW55YXxlbnwwfDB8MHx8fDI%3D",
  },
  {
    category:
      "Experience Kenya's lively entertainment scene and celebrate its passion for sports, from local matches to world-class events and athletic achievements.",
    title: "Nairobi's Nightlife",
    description:
      "Discover the bustling clubs, bars, and live music venues of the capital.",
    imageUrl:
      "https://images.unsplash.com/photo-1688871989206-6837d08cb690?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TmFpcm9iaSdzJTIwTmlnaHRsaWZlfGVufDB8MHwwfHx8Mg%3D%3D",
  },
  {
    category:
      "Experience Kenya's lively entertainment scene and celebrate its passion for sports, from local matches to world-class events and athletic achievements.",
    title: "Coastal Festivals",
    description:
      "Immerse yourself in the unique cultural festivals along the Kenyan coast.",
    imageUrl:
      "https://images.unsplash.com/photo-1709823760485-60b1898704c5?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q29hc3RhbCUyMEZlc3RpdmFscyUyMGtlbnlhfGVufDB8MHwwfHx8Mg%3D%3D",
  },
  {
    category:
      "Experience Kenya's lively entertainment scene and celebrate its passion for sports, from local matches to world-class events and athletic achievements.",
    title: "Marathon Heritage",
    description:
      "Experience Kenya's legendary long-distance runners and their incredible achievements.",
    imageUrl:
      "https://images.unsplash.com/photo-1550344532-c8d65ad8c477?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TWFyYXRob24lMjBIZXJpdGFnZSUyMGtlbnlhfGVufDB8MHwwfHx8Mg%3D%3D",
  },
  {
    category:
      "Experience Kenya's lively entertainment scene and celebrate its passion for sports, from local matches to world-class events and athletic achievements.",
    title: "Football Passion",
    description:
      "Join in the fervent support for local and national football teams.",
    imageUrl:
      "https://images.unsplash.com/photo-1626455846248-dd5876dd64f1?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Rm9vdGJhbGwlMjBQYXNzaW9uJTIwa2VueWF8ZW58MHwwfDB8fHwy",
  },
];

export const faqData = [
  {
    question: "What are the visa requirements for visiting Kenya?",
    answer:
      "Most visitors to Kenya require an e-visa, which can be obtained online before travel. The requirements vary based on your country of origin, so it's best to check the official e-visa portal for specific details.",
  },
  {
    question: "How can I obtain a residency permit in Kenya?",
    answer:
      "Residency permits are issued by the Directorate of Immigration Services. The process and requirements depend on the category of residency you are applying for, such as employment, investment, or family ties.",
  },
  {
    question: "What is the cost of living like in Kenya?",
    answer:
      "The cost of living varies significantly between urban and rural areas. Major cities like Nairobi can be expensive, but overall, it's generally lower than in many Western countries, particularly for food and transportation.",
  },
  {
    question: "What are the healthcare options available?",
    answer:
      "Kenya has a mix of public and private healthcare facilities. Private hospitals, especially in major cities, offer high-quality care with modern facilities. Health insurance is highly recommended for all residents and visitors.",
  },
];

//GovernmentServices
export const Govservices = [
  {
    category: "Digitilization",
    title: "E-Citizen Services Expansion",
    description:
      "Access various government services online, streamlining processes for the Garissa residents.",
    imageUrl:
      "https://images.unsplash.com/photo-1742302053340-b503a08f138d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RGlnaXRpbGl6YXRpb24lMjBFJTIwQ2l0aXplbiUyMFNlcnZpY2VzJTIwRXhwYW5zaW9uJTIwa2VueWF8ZW58MHwwfDB8fHwy",
  },
  {
    category: "Health",
    title: "Special Public Health Programs",
    description:
      "New health initiatives focusing on maternal care and child vaccination launched across the county.",
    imageUrl:
      "https://images.unsplash.com/photo-1666886573553-6548db92db79?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8SGVhbHRoJTIwU3BlY2lhbCUyMFB1YmxpYyUyMEhlYWx0aCUyMFByb2dyYW1zJTIwa2VueWF8ZW58MHwwfDB8fHwy",
  },
  {
    category: "Community",
    title: "Community Development Projects",
    description:
      "Funding allocated for sustainable community projects, enhancing local infrastructure and livelihoods.",
    imageUrl:
      "https://images.unsplash.com/photo-1667644125871-28dc320652e7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Q29tbXVuaXR5JTIwRGV2ZWxvcG1lbnQlMjBQcm9qZWN0cyUyMGtlbnlhfGVufDB8MHwwfHx8Mg%3D%3D",
  },
  {
    category: "Infrastructure",
    title: "Roads & County Infrastructure Projects",
    description:
      "Investments in roads, water, and market infrastructure to boost connectivity and cut transport costs.",
    imageUrl:
      "https://images.unsplash.com/photo-1738574138187-ae52275c61c0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8SW5mcmFzdHJ1Y3R1cmUlMjBSb2FkcyUyMCUyNiUyMENvdW50eSUyMEluZnJhc3RydWN0dXJlJTIwUHJvamVjdHMlMjBrZW55YXxlbnwwfDB8MHx8fDI%3D",
  },
  {
    category: "Social Protection",
    title: "Cash Transfer & Social Safety Nets",
    description:
      "Cash transfers, pensions, and food aid to support vulnerable households and reduce the poverty.",
    imageUrl:
      "https://images.unsplash.com/photo-1655720360377-b97f6715e1ae?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8U29jaWFsJTIwUHJvdGVjdGlvbiUyMENhc2glMjBUcmFuc2ZlciUyMCUyNiUyMFNvY2lhbCUyMFNhZmV0eSUyME5ldHMlMjBrZW55YXxlbnwwfDB8MHx8fDI%3D",
  },
  {
    category: "Agriculture",
    title: "Agricultural Support & Extension Services",
    description:
      "Subsidies, training, and market support to help the farmers and boost productivity as well as incomes.",
    imageUrl:
      "https://images.unsplash.com/photo-1706645740814-528e6687e20d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JpY3VsdHVyYWwlMjBTdXBwb3J0JTIwJTI2JTIwRXh0ZW5zaW9uJTIwU2VydmljZXNrZW55YXxlbnwwfDB8MHx8fDI%3D",
  },
];

export const categoriesData = [
  {
    title: "Business Registration & Setup",
    items: [
      {
        icon: FaBuilding,
        title: "Company Incorporation",
        description: "Register your company quickly and efficiently online.",
      },
      {
        icon: FaFileAlt,
        title: "Business Permits & Licenses",
        description: "Access all necessary permits for legal operation.",
      },
      {
        icon: FaBalanceScale,
        title: "Tax Registration (PIN/VAT)",
        description:
          "Guidance on obtaining your Personal Identification Number.",
      },
    ],
  },
  {
    title: "Land & Property Services",
    items: [
      {
        icon: FaLandmark,
        title: "Land Title Acquisition",
        description:
          "Assistance with securing land titles and ownership verification.",
      },
      {
        icon: FaMapMarkedAlt,
        title: "Property Zoning Information",
        description:
          "Access zoning regulations for industrial, commercial, and residential use.",
      },
      {
        icon: FaHardHat,
        title: "Construction Permits",
        description:
          "Obtain permits for new construction or development projects.",
      },
    ],
  },
  {
    title: "Investment Facilitation",
    items: [
      {
        icon: FaHandshake,
        title: "Investor Handholding Services",
        description:
          "Personalized guidance from project inception to operational launch.",
      },
      {
        icon: FaChartLine,
        title: "Sector-Specific Opportunities",
        description:
          "Insights into high-growth sectors aligned with government priorities.",
      },
      {
        icon: FaGavel,
        title: "Dispute Resolution Mechanisms",
        description:
          "Fair and efficient processes for resolving business disputes.",
      },
    ],
  },
  {
    title: "Regional & Local Support",
    items: [
      {
        icon: FaGift,
        title: "County-Specific Incentives",
        description:
          "Explore unique investment incentives offered by various counties.",
      },
      {
        icon: FaUsers,
        title: "Local Workforce Development",
        description: "Connect with local talent pools and training programs.",
      },
      {
        icon: FaRoad,
        title: "Infrastructure Development Plans",
        description:
          "Information on regional infrastructure projects impacting your investment.",
      },
    ],
  },
];
// FAQ Data structure
export const faqDataSet = [
  {
    question: "How accurate is the county data provided?",
    answer:
      "We source our county data from official Kenyan government portals and verified public records. While we strive for 100% accuracy, data updates are ongoing.",
  },
  {
    question: "How can I report outdated information?",
    answer:
      'Please use the "Direct Support" channel and provide the county name along with the specific information that needs correction. We appreciate your help!',
  },
  {
    question: "Is this service free to use?",
    answer:
      "Yes, exploring counties and basic information is entirely free. Premium features (if any) will be clearly marked.",
  },
  {
    question: "Can I access this data from a mobile device?",
    answer:
      "Absolutely! Our platform is fully responsive and works on all modern devices including smartphones and tablets.",
  },
  {
    question: "Do you offer detailed tutorials or guides?",
    answer:
      "Yes! Check out our Detailed Guides section for in-depth tutorials and articles on using our platform features.",
  },
];

//partnership
// Example partner logos (replace with real images or URLs)
export const partners = [
  {
    name: "Partner One",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
  },
  {
    name: "Partner Two",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
  },
  {
    name: "Partner Three",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
  },
  {
    name: "Partner Four",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Google.png",
  },
  {
    name: "Partner Five",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/02/Stack_Overflow_logo.svg",
  },
];
//usefulllinkpage
export const usefulLinks = [
  {
    title: "FAQs",
    url: "/faqs",
    description: "Frequently asked questions to help you get started.",
  },
  {
    title: "Contact Support",
    url: "/contact-us",
    description: "Reach our team for any technical or personal queries.",
  },
  {
    title: "Privacy Policy",
    url: "/privacy-policy",
    description: "Read about how we handle your personal data and privacy.",
  },
  {
    title: "Terms & Conditions",
    url: "/terms-of-use",
    description:
      "Learn about the rules and regulations for using our platform.",
  },
  {
    title: "Disclaimer",
    url: "/disclaimer",
    description: "Important legal disclaimers and usage notices.",
  },
  {
    title: "Government Services",
    url: "/government-services",
    description: "Access official government-related services and resources.",
  },
  {
    title: "Support",
    url: "/support",
    description:
      "Get direct assistance from our team and find solutions quickly.",
  },
];

//news
export const NEWS_CATEGORIES = [
  "Select a category",
  "Economy",
  "Development",
  "Health",
  "Education",
  "Community",
];
export const statusColors = {
  Published: "bg-green-600 text-white",
  Rejected: "bg-red-600 text-white",
  Draft: "bg-blue-600 text-white",
  Economy: "bg-green-700 text-white",
};

// Stats Cards Data
export const statsCardsData = [
  {
    title: "Total Investments",
    value: "12.5M",
    unit: "Ksh",
    change: "+15% from last month",
    icon: "DollarSign", // We’ll map icons in component
  },
  {
    title: "Active Opportunities",
    value: "2,350",
    change: "+20% this week",
    icon: "Briefcase",
  },
  {
    title: "Submitted News",
    value: "124",
    change: "+5 articles this month",
    icon: "FileText",
  },
];

// Data.js (or separate file)
export const promotionsCardsData = [
  {
    title: "Export Ready Program",
    businessName: "Tech Co.",
    description:
      "A program to help local businesses export their products globally.",
    status: "Active",
    validFrom: "01-10-2025",
    validTo: "31-12-2025",
    media: { name: "export_program.pdf", type: "document" },
  },
  {
    title: "Startup Grant",
    businessName: "Startup Hub",
    description: "Financial support for promising startups in the tech sector.",
    status: "Pending",
    validFrom: "15-09-2025",
    validTo: "15-12-2025",
    media: { name: "startup_grant.jpg", type: "image" },
  },
  {
    title: "Local Market Fair",
    businessName: "City Market",
    description: "Promote your products at the annual city market fair.",
    status: "Expired",
    validFrom: "01-06-2025",
    validTo: "30-06-2025",
    media: { name: "market_fair.png", type: "image" },
  },
  {
    title: "Innovation Challenge",
    businessName: "Tech Innovators",
    description:
      "Compete with other startups and win funding for innovative ideas.",
    status: "Active",
    validFrom: "05-10-2025",
    validTo: "05-11-2025",
    media: { name: "innovation_challenge.pdf", type: "document" },
  },
  {
    title: "SME Training Program",
    businessName: "Biz Academy",
    description:
      "Training sessions for small and medium enterprises to scale operations.",
    status: "Pending",
    validFrom: "10-10-2025",
    validTo: "10-12-2025",
    media: { name: "sme_training.docx", type: "document" },
  },
];

// utils/Data.js
export const settingsCardsData = [
  {
    title: "Total Users",
    value: "1,245",
    unit: "",
    change: "+8% this month",
    icon: "Briefcase", // maps to StatCard iconsMap
  },
  {
    title: "Active Settings",
    value: "52",
    unit: "",
    change: "+5% from last month",
    icon: "FileText",
  },
  {
    title: "Pending Requests",
    value: "12",
    unit: "",
    change: "-3% from last week",
    icon: "DollarSign",
  },
];

export const AdminstatsData = [
  { title: "Pending News", value: 17, icon: HiOutlineDocumentText },
  { title: "Pending Promotions", value: 8, icon: FaRocket },
  { title: "Total Users", value: 851, icon: HiOutlineUsers },
  { title: "Published News", value: 17, icon: HiOutlineDocumentText },
  { title: "Published Promotions", value: 8, icon: FaRocket },
  { title: "Total Investments", value: 851, icon: FaDollarSign },
];

export const pendingItemsData = [
  { title: "New feature added", category: "News", date: "Oct 14, 2025" },
  { title: "Special Offer", category: "Promotion", date: "Oct 13, 2025" },
];

//admin
// News List Data
export const newsListData = [
  {
    id: 1,
    title: "Kenya launches new Tech Investment Program",
    author: "John Doe",
    date: "Oct 2, 2025",
    category: "Technology",
    description:
      "Kenya has launched a new tech investment initiative aimed at supporting emerging startups focused on AI and automation.",
    submittedBy: "John Doe",
    status: "Pending",
    media: [
      { type: "image", src: "/assets/news/tech-program.jpg" },
      { type: "video", src: "/assets/news/tech-video.mp4" },
    ],
  },
  {
    id: 2,
    title: "Startup Expo 2025 announced in Nairobi",
    author: "Jane Smith",
    date: "Sep 30, 2025",
    category: "Business",
    description:
      "Nairobi will host Startup Expo 2025, bringing together over 200 startups and 100 investors from across Africa.",
    submittedBy: "Jane Smith",
    status: "Pending",
    media: [{ type: "image", src: "/assets/news/startup-expo.jpg" }],
  },
  {
    id: 3,
    title: "New tax policies for foreign investors",
    author: "Michael Lee",
    date: "Sep 25, 2025",
    category: "Finance",
    description:
      "Kenya has introduced new tax reforms to make it easier for foreign investors to operate in the country.",
    submittedBy: "Michael Lee",
    status: "Pending",
    media: [{ type: "image", src: "/assets/news/tax-policy.jpg" }],
  },
  {
    id: 4,
    title: "East Africa trade agreements update",
    author: "Admin",
    date: "Sep 20, 2025",
    category: "Trade",
    description:
      "The East African Community has announced updates to trade agreements to boost cross-border commerce.",
    submittedBy: "Admin",
    status: "Approved",
    media: [{ type: "image", src: "/assets/news/trade-update.jpg" }],
  },
  {
    id: 5,
    title: "Kenya partners with global AI firms",
    author: "Sarah Connor",
    date: "Sep 18, 2025",
    category: "AI",
    description:
      "Kenya's government partners with global AI leaders to develop machine learning programs in public education.",
    submittedBy: "Sarah Connor",
    status: "Pending",
    media: [
      { type: "image", src: "/assets/news/ai-partnership.jpg" },
      { type: "video", src: "/assets/news/ai-collab.mp4" },
    ],
  },
  {
    id: 6,
    title: "Green energy startups gain funding boost",
    author: "David Kim",
    date: "Sep 15, 2025",
    category: "Environment",
    description:
      "Several green energy startups across Kenya have received government-backed funding to accelerate sustainability projects.",
    submittedBy: "David Kim",
    status: "Rejected",
    media: [{ type: "image", src: "/assets/news/green-energy.jpg" }],
  },
  {
    id: 7,
    title: "Nairobi fintech firms expand to West Africa",
    author: "Emily Wang",
    date: "Sep 12, 2025",
    category: "Finance",
    description:
      "Nairobi-based fintech firms are expanding their operations to Nigeria and Ghana as part of a major growth strategy.",
    submittedBy: "Emily Wang",
    status: "Approved",
    media: [{ type: "image", src: "/assets/news/fintech.jpg" }],
  },
  {
    id: 8,
    title: "Kenya’s digital currency pilot launches",
    author: "Mark Brown",
    date: "Sep 10, 2025",
    category: "Fintech",
    description:
      "The Central Bank of Kenya has officially launched its pilot project for a government-backed digital currency.",
    submittedBy: "Mark Brown",
    status: "Pending",
    media: [
      { type: "image", src: "/assets/news/digital-currency.jpg" },
      { type: "video", src: "/assets/news/digital-currency-demo.mp4" },
    ],
  },
  {
    id: 9,
    title: "African startups secure record investments",
    author: "Alice Johnson",
    date: "Sep 8, 2025",
    category: "Business",
    description:
      "African startups have collectively secured a record $2 billion in venture capital funding this quarter.",
    submittedBy: "Alice Johnson",
    status: "Approved",
    media: [{ type: "image", src: "/assets/news/investments.jpg" }],
  },
  {
    id: 10,
    title: "Kenya opens new innovation hubs in rural areas",
    author: "Robert Wilson",
    date: "Sep 5, 2025",
    category: "Innovation",
    description:
      "Kenya’s government has opened new innovation hubs in rural regions to empower young entrepreneurs.",
    submittedBy: "Robert Wilson",
    status: "Pending",
    media: [{ type: "image", src: "/assets/news/innovation-hub.jpg" }],
  },
];

export const businessPromotionData = [
  {
    id: 1,
    title: "Export Readiness Program",
    company: "Global Trade Co.",
    date: "Oct 1, 2025",
    status: "Pending",
    validFrom: "Oct 5, 2025",
    validTo: "Dec 31, 2025",
    details:
      "A nationwide initiative to prepare SMEs for global market expansion through export training, mentorship, and trade opportunities.",
    investmentAsk: "$25,000",
    media: [
      { type: "image", src: "/assets/promo1.jpg" },
      { type: "video", src: "/assets/promo1.mp4" },
    ],
  },
  {
    id: 2,
    title: "SME Digital Transformation",
    company: "Tech Solutions Ltd",
    date: "Sep 28, 2025",
    status: "Approved",
    validFrom: "Oct 1, 2025",
    validTo: "Nov 30, 2025",
    details:
      "Empowering small and medium enterprises to adopt cloud computing, digital payment systems, and modern ERP solutions.",
    investmentAsk: "$40,000",
    media: [{ type: "image", src: "/assets/promo2.jpg" }],
  },
  {
    id: 3,
    title: "Green Energy Initiative Fund",
    company: "Eco Ventures",
    date: "Sep 25, 2025",
    status: "Pending",
    validFrom: "Sep 28, 2025",
    validTo: "Dec 15, 2025",
    details:
      "A sustainability project focused on promoting clean energy solutions across rural areas through solar micro-grids.",
    investmentAsk: "$50,000",
    media: [
      { type: "image", src: "/assets/promo3.jpg" },
      { type: "image", src: "/assets/promo4.jpg" },
    ],
  },
  {
    id: 4,
    title: "Agri-Tech Startup Challenge",
    company: "Agro Innovations",
    date: "Sep 20, 2025",
    status: "Rejected",
    validFrom: "Sep 25, 2025",
    validTo: "Oct 30, 2025",
    details:
      "Competition for innovative Agri-Tech startups to present smart farming solutions for sustainable food production.",
    investmentAsk: "$15,000",
    media: [{ type: "image", src: "/assets/promo5.jpg" }],
  },
  {
    id: 5,
    title: "FinTech Accelerator Cohort 3",
    company: "Nexus Capital",
    date: "Sep 15, 2025",
    status: "Pending",
    validFrom: "Sep 20, 2025",
    validTo: "Dec 10, 2025",
    details:
      "An accelerator program helping FinTech startups with mentorship, seed funding, and networking opportunities.",
    investmentAsk: "$30,000",
    media: [{ type: "image", src: "/assets/promo6.jpg" }],
  },
  {
    id: 6,
    title: "Women in Business Mentorship",
    company: "Empower Foundation",
    date: "Sep 10, 2025",
    status: "Pending",
    validFrom: "Sep 12, 2025",
    validTo: "Dec 1, 2025",
    details:
      "A mentorship initiative designed to help women entrepreneurs develop leadership, financial, and marketing skills.",
    investmentAsk: "$20,000",
    media: [{ type: "image", src: "/assets/promo7.jpg" }],
  },
  {
    id: 7,
    title: "Infrastructure Bond Offering",
    company: "National Bank",
    date: "Sep 5, 2025",
    status: "Pending",
    validFrom: "Sep 6, 2025",
    validTo: "Nov 30, 2025",
    details:
      "A major bond program aimed at funding national infrastructure projects, open for institutional investors.",
    investmentAsk: "$100,000",
    media: [{ type: "image", src: "/assets/promo8.jpg" }],
  },
  {
    id: 8,
    title: "Tourism Marketing Campaign",
    company: "Coastline Resorts",
    date: "Sep 1, 2025",
    status: "Approved",
    validFrom: "Sep 3, 2025",
    validTo: "Nov 30, 2025",
    details:
      "Marketing campaign promoting Kenya’s coastal tourism destinations through international digital media.",
    investmentAsk: "$35,000",
    media: [{ type: "image", src: "/assets/promo9.jpg" }],
  },
  {
    id: 9,
    title: "HealthTech Pilot Program",
    company: "MedCare Systems",
    date: "Aug 28, 2025",
    status: "Pending",
    validFrom: "Sep 1, 2025",
    validTo: "Nov 15, 2025",
    details:
      "Pilot project introducing AI-driven healthcare monitoring devices in community clinics.",
    investmentAsk: "$45,000",
    media: [{ type: "video", src: "/assets/promo10.mp4" }],
  },
  {
    id: 10,
    title: "Artisan Craft Export Subsidy",
    company: "Creative Hub",
    date: "Aug 20, 2025",
    status: "Pending",
    validFrom: "Aug 25, 2025",
    validTo: "Dec 31, 2025",
    details:
      "Government-backed program offering export incentives and branding support for local artisans.",
    investmentAsk: "$18,000",
    media: [{ type: "image", src: "/assets/promo11.jpg" }],
  },
];

export const initialUsers = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "User",
    status: "Active",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 3,
    name: "Michael Lee",
    email: "michael@example.com",
    role: "User",
    status: "Blocked",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@example.com",
    role: "User",
    status: "Active",
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david@example.com",
    role: "Admin",
    status: "Blocked",
  },
  {
    id: 6,
    name: "Sophia Brown",
    email: "sophia@example.com",
    role: "User",
    status: "Active",
  },
  {
    id: 7,
    name: "James Johnson",
    email: "james@example.com",
    role: "User",
    status: "Active",
  },
  {
    id: 8,
    name: "David Wilson",
    email: "david@example.com",
    role: "Admin",
    status: "Blocked",
  },
  {
    id: 9,
    name: "Sophia Brown",
    email: "sophia@example.com",
    role: "User",
    status: "Active",
  },
  {
    id: 10,
    name: "James Johnson",
    email: "james@example.com",
    role: "User",
    status: "Active",
  },
];

export const admin = {
  name: "Rida Khan",
  email: "rida@example.com",
  avatar: "https://i.pravatar.cc/100?img=5",
};

export const adminMenu = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Review News", icon: NewsIcon },
  { name: "Review Promotion", icon: PromotionIcon },
  { name: "Settings", icon: CogIcon },
];
export const user = {
  name: "Rida Khan",
  email: "rida@example.com",
  avatar: "https://i.pravatar.cc/100?img=5",
};

export const userMenu = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "News Management", icon: Newspaper },
  { name: "Promotions", icon: Rocket },
  { name: "Settings", icon: CogIcon },
];

export const iconsMap = {
  DollarSign: DollarSign,
  Briefcase: Briefcase,
  FileText: FileText,
};

export const businessFormInitialValues = {
  title: "",
  businessName: "",
  description: "",
  investmentAmount: "",
  validFrom: "",
  validTo: "",
  image: null, // file
};


export const businessFormFields = [
  {
    label: "Promotion Title",
    name: "title",
    placeholder: "e.g., Summer Sale 50% Off",
  },
  {
    label: "Business Name",
    name: "businessName",
    placeholder: "e.g., ABC Clothing Store",
  },
  {
    label: "Investment Amount",
    name: "investmentAmount", // ✅ changed
    placeholder: "e.g., 50000",
    type: "number",
  },
];

export const dateFields = [
  { name: "validFrom", label: "Valid From" },
  { name: "validTo", label: "Valid To" },
];

export const businessFormStyle = {
  uploadIcon: FiUpload,
  colors: Colors.primary,
};

// ======================
// Business Promotion Data & Helpers
// ======================
export const getStatusClasses = (status) => {
  switch (status) {
    case "Pending":
      return "bg-amber-100 text-amber-700 font-semibold px-3 py-1 rounded-xl inline-block shadow-sm";
    case "Approved":
      return "bg-gray-200 text-gray-800 font-semibold px-3 py-1 rounded-xl inline-block shadow-sm";
    case "Rejected":
      return "bg-red-500 text-white font-semibold px-3 py-1 rounded-xl inline-block shadow-sm";
    default:
      return "bg-gray-100 text-gray-700 font-semibold px-3 py-1 rounded-xl inline-block shadow-sm";
  }
};

// ======================
// Dashboard Constants & Dummy Data
// ======================

export const activityData = [
  {
    icon: "Briefcase",
    title: "New investment 'Nairobi Tech Hub' added.",
    time: "2 hours ago",
    iconClass: "bg-indigo-600",
  },
  {
    icon: "FaRocket",
    title: "Promotion 'Export Ready Program' pending.",
    time: "3 days ago",
    iconClass: "bg-yellow-600",
  },
  {
    icon: "Settings",
    title: "System update completed.",
    time: "2 weeks ago",
    iconClass: "bg-slate-600",
  },
  {
    icon: "Newspaper",
    title: "News 'Kenya's Economic Outlook' published.",
    time: "Yesterday",
    iconClass: "bg-green-600",
  },
];

export const upcomingEvents = [
  {
    name: "Policy Review Meeting",
    date: "Oct 15",
    color: "bg-red-100 text-red-700",
  },
  {
    name: "Q4 Budget Finalization",
    date: "Nov 01",
    color: "bg-indigo-100 text-indigo-700",
  },
];

// DEFAULT SETTINGS DATA
export const defaultSettingsData = {
  name: "John Doe",
  email: "johndoe@gmail.com",
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

// SETTINGS SECTION HEADERS
export const settingsSections = {
  profile: {
    title: "Personal Profile",
    description: "Update your name and primary contact details.",
  },
  security: {
    title: "Account Security",
    description: "Use a strong, unique password to protect your account.",
  },
};

export const selectedRegion = "All Regions";
export const chartData = {
  labels: chartLabels,
  datasets: [
    {
      label: "Enrollment Overview",
      data: enrollmentData[selectedRegion] || enrollmentData["All Regions"],
      backgroundColor: Colors.primary,
      borderRadius: 8,
    },
  ],
};

export const KenyaInfo = {
  fullText: `Kenya is a land of limitless opportunities, where tradition meets progress
  and potential thrives across every sector. From its rapidly growing
  business landscape and innovative start-ups to a strong agricultural
  backbone that feeds both the nation and international markets, Kenya
  is emerging as a hub for sustainable growth. The country's expanding
  healthcare and education systems continue to empower its people, while
  tourism flourishes through breathtaking landscapes, world-renowned
  wildlife, and a rich cultural heritage that captivates millions of
  visitors each year. With a dynamic workforce, strategic location, and
  an environment that welcomes investment, Kenya offers unmatched
  prospects for those seeking to grow in fields such as trade,
  agriculture, healthcare, education, and tourism. Investing in Kenya
  means not only tapping into a thriving economy but also becoming part
  of a vibrant culture that values innovation, resilience, and progress.`,
};

export const filterButtons = [
  "All",
  "Standard Media",
  "The Star",
  "Citizen Digital",
  "KBC",
  "People Daily",
];

export const tabs = [
  "Counties",
  "Health",
  "Business",
  "Education",
  "Agriculture",
  "Technology",
  "Tourism",
  "Economy",
];

export const kenyaEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4187315.421516082!2d35.34860085816353!3d-0.03816223523498305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x183751261d76678b%3A0xdc7e2d9b68e0d7c!2sKenya!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske";

export const supportOptionsData = [
  {
    icon: "MdFlashOn",
    title: "Quick FAQs",
    description:
      "Find instant answers to common questions about counties, data, and services.",
    linkText: "Browse Knowledge Base",
    route: "/faqs",
  },
  {
    icon: "MdHeadset",
    title: "Direct Support",
    description:
      "For personal queries or technical issues, connect directly with our team.",
    linkText: "Go to Contact Page",
    route: "/contact-us",
  },
  {
    icon: "BsBook",
    title: "Detailed Guides",
    description:
      "Explore in-depth tutorials and articles on using our platform features.",
    linkText: "View Documentation",
    route: "/about-us",
  },
];
