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

export const HourlyConsumptionPattern = ({ data, darkMode }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
        No data available
      </div>
    );
  }

  // Aggregate data by hour of day
  const hourlyData = Array(24).fill(0).map(() => ({
    hour: 0,
    totalPower: 0,
    count: 0,
    avgPower: 0
  }));

  data.forEach(row => {
    const hour = new Date(row.datetime).getHours();
    hourlyData[hour].hour = hour;
    hourlyData[hour].totalPower += row.Global_active_power || 0;
    hourlyData[hour].count++;
  });

  // Calculate averages
  hourlyData.forEach(hour => {
    hour.avgPower = hour.count > 0 ? hour.totalPower / hour.count : 0;
  });

  // Create gradient colors based on consumption level
  const createGradient = (value, max) => {
    const intensity = value / max;
    if (intensity > 0.8) return 'rgba(239, 68, 68, 0.8)'; // High - Red
    if (intensity > 0.6) return 'rgba(251, 146, 60, 0.8)'; // Medium-High - Orange
    if (intensity > 0.4) return 'rgba(250, 204, 21, 0.8)'; // Medium - Yellow
    if (intensity > 0.2) return 'rgba(34, 197, 94, 0.8)'; // Low-Medium - Green
    return 'rgba(59, 130, 246, 0.8)'; // Low - Blue
  };

  const maxPower = Math.max(...hourlyData.map(h => h.avgPower));

  const chartData = {
    labels: hourlyData.map(h => `${h.hour}:00`),
    datasets: [
      {
        label: 'Average Power Consumption (kW)',
        data: hourlyData.map(h => h.avgPower),
        backgroundColor: hourlyData.map(h => createGradient(h.avgPower, maxPower)),
        borderColor: hourlyData.map(h => createGradient(h.avgPower, maxPower).replace('0.8', '1')),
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
            const hour = context.dataIndex;
            const avgPower = context.parsed.y;
            const count = hourlyData[hour].count;
            return [
              `Hour: ${hour}:00`,
              `Avg Power: ${avgPower.toFixed(2)} kW`,
              `Data Points: ${count.toLocaleString()}`
            ];
          }
        }
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Hour of Day',
          color: darkMode ? '#9ca3af' : '#6b7280',
        },
        ticks: {
          color: darkMode ? '#9ca3af' : '#6b7280',
          maxRotation: 45,
          minRotation: 45
        },
        grid: {
          color: darkMode ? '#374151' : '#e5e7eb',
        }
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Average Power (kW)',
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
