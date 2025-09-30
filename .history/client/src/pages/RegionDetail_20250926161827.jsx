import React from "react";
import { useParams } from "react-router-dom";
import { RegionsCardData } from "../../../utils/Data";

const RegionDetail = () => {
  const { id } = useParams(); // 👈 URL se id lo
  const region = RegionsCardData.find((r) => r.id === id);

  if (!region) {
    return <div className="p-8 text-center text-red-600">Region not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">{region.title}</h1>
      <img
        src={region.image}
        alt={region.title}
        className="w-full h-80 object-cover rounded-lg mb-6"
      />
      <p className="text-lg text-gray-700">{region.description}</p>
    </div>
  );
};

export default RegionDetail;
