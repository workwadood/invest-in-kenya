import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const KeyEducationSection = () => {
  const chartData = {
    labels: ['Primary', 'Secondary', 'TVET', 'University'],
    datasets: [
      {
        label: 'Enrollment Overview',
        data: [11000000, 9500000, 2500000, 1000000], // Example data
        backgroundColor: '#60a5fa',
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Enrollment Overview',
        font: {
          size: 20,
          weight: 'bold'
        },
        color: '#1f2937'
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#4b5563'
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          borderDash: [5, 5],
          color: '#e5e7eb',
        },
        ticks: {
          color: '#4b5563',
          callback: function (value) {
            if (value >= 1000000) {
              return (value / 1000000) + 'M';
            }
            if (value >= 1000) {
              return (value / 1000) + 'K';
            }
            return value;
          },
        },
      },
    },
  };

  const stats = [
    {
      title: 'Literacy Rate',
      value: '85 %',
      description: 'Adult Literacy rate in the county.',
      icon: '📖',
    },
    {
      title: 'Student Enrollment',
      value: '500K+',
      description: 'Total students across all levels.',
      icon: '🧑‍🎓',
    },
    {
      title: 'Institutions',
      value: '1.2K',
      description: 'Primary, Secondary Education.',
      icon: '🏠',
    },
    {
      title: 'Higher Education Grads',
      value: '50K/Yr',
      description: 'Graduate from many institutions.',
      icon: '🎓',
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        {/* Main Header and Dropdown */}
        <div className="flex items-center justify-between space-x-4 mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Education in Nairobi Region
          </h1>
          <div className="relative inline-block text-left">
            <button className="inline-flex justify-between items-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none">
              All Regions
              <svg className="-mr-1 ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {/* Key Education Statistics Section */}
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

        {/* Student Enrollment by Level Section */}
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