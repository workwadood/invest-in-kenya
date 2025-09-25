import React, { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { enrollmentData, statsData, regions } from "../../../utils/data";

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const KeyEducationSection = () => {
  const [selectedRegion, setSelectedRegion] = useState("All Regions");

  const chartData = {
    labels: ["Primary", "Secondary", "TVET", "University"],
    datasets: [
      {
        label: "Enrollment Overview",
        data: enrollmentData[selectedRegion] || enrollmentData["All Regions"],
        backgroundColor: "#60a5fa",
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: "Enrollment Overview",
        font: { size: 20, weight: "bold" },
        color: "#1f2937",
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: "#4b5563" } },
      y: {
        beginAtZero: true,
        grid: { borderDash: [5, 5], color: "#e5e7eb" },
        ticks: {
          color: "#4b5563",
          callback: (value) =>
            value >= 1000000 ? value / 1000000 + "M" : value >= 1000 ? value / 1000 + "K" : value,
        },
      },
    },
  };

  const stats = statsData[selectedRegion] || statsData["All Regions"];

  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">

        {/* Stats */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-700 mb-6">Key Education Statistics</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
                <div className="text-3xl text-gray-600 mb-2">{stat.icon}</div>
                <p className="text-lg font-semibold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-700 mb-6">Student Enrollment by Level</h2>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-96">
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default KeyEducationSection;
