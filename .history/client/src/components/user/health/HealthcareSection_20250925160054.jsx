import React from "react";

const hospitals = [
  {
    image: "https://placehold.co/600x400/E5E7EB/1F2937?text=Hospital+Image",
    title: "Nairobi Hospital",
    category: "Private",
    description:
      "A leading private hospital in Kenya known for its comprehensive medical services, advanced technology, and patient-centered care. Specializes in cardiology, oncology, and surgical procedures.",
  },
  {
    image: "https://placehold.co/600x400/E5E7EB/1F2937?text=Hospital+Image",
    title: "Kenyatta National Hospital",
    category: "Public",
    description:
      "The largest public referral hospital in Kenya and a teaching hospital for the University of Nairobi College of Health Sciences. Offers a wide range of specialized medical services.",
  },
  {
    image: "https://placehold.co/600x400/E5E7EB/1F2937?text=Hospital+Image",
    title: "Aga Khan University Hospital",
    category: "Private",
    description:
      "An internationally recognized teaching hospital with a focus on advanced medical education, research, and patient care. Known for its high-quality specialist services.",
  },
  {
    image: "https://placehold.co/600x400/E5E7EB/1F2937?text=Hospital+Image",
    title: "Mater Misericordiae Hospital",
    category: "Private",
    description:
      "A faith-based hospital committed to providing quality, affordable healthcare. Offers a wide range of medical and surgical services, including maternity and pediatric care.",
  },
  {
    image: "https://placehold.co/600x400/E5E7EB/1F2937?text=Hospital+Image",
    title: "Karen Hospital",
    category: "Private",
    description:
      "A leading multi-specialty hospital offering world-class medical facilities and services in a serene environment. Specializes in cardiac care, cancer treatment, and critical care.",
  },
  {
    image: "https://placehold.co/600x400/E5E7EB/1F2937?text=Hospital+Image",
    title: "Moi Teaching & Referral Hospital",
    category: "Public",
    description:
      "One of the largest referral hospitals in Kenya, serving the western region and parts of East Africa. A major training institution for health professionals.",
  },
];

// Utility to style category tags
const categoryColors = {
  Private: "bg-blue-50 text-blue-700 border-blue-200",
  Public: "bg-green-50 text-green-700 border-green-200",
};

const HospitalCard = ({ image, title, category, description }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md overflow-hidden border border-gray-200 transition duration-200 ease-in-out">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900 leading-snug">
            {title}
          </h3>
          <span
            className={`text-xs font-medium px-2 py-1 rounded-full border ${categoryColors[category]}`}
          >
            {category}
          </span>
        </div>
        <p className="text-sm text-gray-600 line-clamp-3">{description}</p>
      </div>
    </div>
  );
};

const HospitalsSection = () => {
  return (
    <div className="bg-gray-100 font-sans antialiased px-6 py-12">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8 text-center">
          Leading Hospitals in Kenya
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hospitals.map((hospital, index) => (
            <HospitalCard
              key={index}
              image={hospital.image}
              title={hospital.title}
              category={hospital.category}
              description={hospital.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HospitalsSection;
