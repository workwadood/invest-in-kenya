import React from "react";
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
import { enrollmentData, statsData, Colors } from "../../../utils/Data";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const KeyEducationSection = ({ selectedRegion }) => {
  const chartData = {
    labels: ["Primary", "Secondary", "TVET", "University"],
    datasets: [
      {
        label: "Enrollment Overview",
        data: enrollmentData[selectedRegion] || enrollmentData["All Regions"],
        backgroundColor: Colors.primary,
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

  const stats = statsData[selectedRegion] || statsData["All Regions"];

  return (
    <div className="bg-white font-sans antialiased px-4 sm:px-6 lg:px-8 py-8">
      <div className="container mx-auto max-w-7xl">
        {/* Stats */}
        <div className="mb-10">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-700 mb-6 text-center sm:text-left">
            Key Education Statistics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 text-center hover:shadow-md transition"
              >
                <div className="text-2xl sm:text-3xl text-gray-600 mb-2">
                  {stat.icon}
                </div>
                <p className="text-base sm:text-lg font-semibold text-gray-900">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="mb-12 sm:mb-16">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-700 mb-6 text-center sm:text-left">
            Student Enrollment by Level
          </h2>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 h-72 sm:h-96">
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default KeyEducationSection;
