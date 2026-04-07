import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Scatter } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend
);

export const PowerVoltageScatter = ({ data, darkMode }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
        No data available
      </div>
    );
  }

  // Sample data points for better performance (every 100th point)
  const sampledData = data.filter((_, index) => index % 100 === 0);

  const chartData = {
    datasets: [
      {
        label: 'Power vs Voltage Relationship',
        data: sampledData.map(row => ({
          x: row.Voltage,
          y: row.Global_active_power
        })),
        backgroundColor: 'rgba(59, 130, 246, 0.6)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
        pointRadius: 3,
        pointHoverRadius: 5,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'nearest',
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
            return [
              `Voltage: ${context.parsed.x.toFixed(2)} V`,
              `Power: ${context.parsed.y.toFixed(2)} kW`
            ];
          }
        }
      }
    },
    scales: {
      x: {
        type: 'linear',
        position: 'bottom',
        title: {
          display: true,
          text: 'Voltage (V)',
          color: darkMode ? '#9ca3af' : '#6b7280',
        },
        ticks: {
          color: darkMode ? '#9ca3af' : '#6b7280',
        },
        grid: {
          color: darkMode ? '#374151' : '#e5e7eb',
        }
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Global Active Power (kW)',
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
      <Scatter data={chartData} options={options} />
    </div>
  );
};
