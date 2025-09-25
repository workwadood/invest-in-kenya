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
import { regions } from "../../../utils/Data";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const enrollmentData = {
  "All Regions": [11000000, 9500000, 2500000, 1000000],
  "Nairobi Region": [3000000, 2500000, 500000, 200000],
  "Northern Region": [1200000, 1000000, 250000, 80000],
  "Rift Valley Region": [2000000, 1800000, 400000, 150000],
  "Lake Region": [800000, 700000, 150000, 50000],
  "Mountain Region": [1500000, 1200000, 300000, 100000],
  "Coast Region": [1000000, 900000, 200000, 80000],
};

const statsData = {
  "All Regions": [
    { title: "Literacy Rate", value: "85%", description: "Adult Literacy rate in the country.", icon: "📖" },
    { title: "Student Enrollment", value: "500K+", description: "Total students across all levels.", icon: "🧑‍🎓" },
    { title: "Institutions", value: "1.2K", description: "Primary, Secondary Education.", icon: "🏫" },
    { title: "Higher Education Grads", value: "50K/Yr", description: "Graduate from many institutions.", icon: "🎓" },
  ],
  "Nairobi Region": [
    { title: "Literacy Rate", value: "92%", description: "Adult Literacy rate in Nairobi.", icon: "📖" },
    { title: "Student Enrollment", value: "120K+", description: "Students across all levels.", icon: "🧑‍🎓" },
    { title: "Institutions", value: "350", description: "Primary, Secondary Education.", icon: "🏫" },
    { title: "Higher Education Grads", value: "10K/Yr", description: "Graduate annually.", icon: "🎓" },
  ],
  "Northern Region": [
    { title: "Literacy Rate", value: "75%", description: "Adult Literacy rate in Northern Region.", icon: "📖" },
    { title: "Student Enrollment", value: "60K+", description: "Students across all levels.", icon: "🧑‍🎓" },
    { title: "Institutions", value: "200", description: "Primary, Secondary Education.", icon: "🏫" },
    { title: "Higher Education Grads", value: "5K/Yr", description: "Graduate annually.", icon: "🎓" },
  ],
  // add the remaining regions similarly...
};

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
      title: { display: true, text: "Enrollment Overview", font: { size: 20, weight: "bold" }, color: "#1f2937" },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: "#4b5563" } },
      y: {
        beginAtZero: true,
        grid: { borderDash: [5, 5], color: "#e5e7eb" },
        ticks: {
          color: "#4b5563",
          callback: (value) => (value >= 1000000 ? value / 1000000 + "M" : value >= 1000 ? value / 1000 + "K" : value),
        },
      },
    },
  };

  const stats = statsData[selectedRegion] || statsData["All Regions"];

  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between space-x-4 mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Education in {selectedRegion}
          </h1>
          <div className="relative inline-block text-left">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="inline-flex justify-between items-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none"
            >
              {regions.map((region, idx) => (
                <option key={idx} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>
        </div>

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
