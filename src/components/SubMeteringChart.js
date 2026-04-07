import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const SubMeteringChart = ({ data, darkMode }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
        No data available
      </div>
    );
  }

  // Aggregate data by day for better visualization
  const dailyAggregates = {};
  data.forEach(row => {
    const dateKey = new Date(row.datetime).toDateString();
    if (!dailyAggregates[dateKey]) {
      dailyAggregates[dateKey] = {
        Sub_metering_1: 0,
        Sub_metering_2: 0,
        Sub_metering_3: 0,
        count: 0
      };
    }
    dailyAggregates[dateKey].Sub_metering_1 += row.Sub_metering_1 || 0;
    dailyAggregates[dateKey].Sub_metering_2 += row.Sub_metering_2 || 0;
    dailyAggregates[dateKey].Sub_metering_3 += row.Sub_metering_3 || 0;
    dailyAggregates[dateKey].count++;
  });

  const labels = Object.keys(dailyAggregates).slice(-30); // Last 30 days
  const chartData = {
    labels: labels.map(date => new Date(date).toLocaleDateString()),
    datasets: [
      {
        label: 'Kitchen (Sub-metering 1)',
        data: labels.map(date => dailyAggregates[date].Sub_metering_1),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
      },
      {
        label: 'Laundry (Sub-metering 2)',
        data: labels.map(date => dailyAggregates[date].Sub_metering_2),
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderColor: 'rgb(34, 197, 94)',
        borderWidth: 1,
      },
      {
        label: 'Water heater/AC (Sub-metering 3)',
        data: labels.map(date => dailyAggregates[date].Sub_metering_3),
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
        borderColor: 'rgb(239, 68, 68)',
        borderWidth: 1,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: darkMode ? '#ffffff' : '#000000',
        }
      },
      title: {
        display: false
      },
      tooltip: {
        backgroundColor: darkMode ? '#1f2937' : '#ffffff',
        titleColor: darkMode ? '#ffffff' : '#000000',
        bodyColor: darkMode ? '#ffffff' : '#000000',
        borderColor: darkMode ? '#374151' : '#e5e7eb',
        borderWidth: 1,
        callbacks: {
          label: function(context) {
            return `${context.dataset.label}: ${context.parsed.y.toFixed(2)} Wh`;
          }
        }
      }
    },
    scales: {
      x: {
        stacked: true,
        ticks: {
          color: darkMode ? '#9ca3af' : '#6b7280',
        },
        grid: {
          color: darkMode ? '#374151' : '#e5e7eb',
        }
      },
      y: {
        stacked: true,
        beginAtZero: true,
        title: {
          display: true,
          text: 'Energy Consumption (Wh)',
          color: darkMode ? '#9ca3af' : '#6b7280',
        },
        ticks: {
          color: darkMode ? '#9ca3af' : '#6b7280',
        },
        grid: {
          color: darkMode ? '#374151' : '#e5e7eb',
        }
      }
    }
  };

  return (
    <div className="chart-container">
      <Bar data={chartData} options={options} />
    </div>
  );
};
