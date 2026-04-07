import React from 'react';
import { Zap, TrendingUp, Activity, Calendar } from 'lucide-react';
import { formatNumber } from '../utils/dataProcessor';

export const StatisticsCards = ({ statistics }) => {
  const cards = [
    {
      title: 'Avg Active Power',
      value: `${formatNumber(statistics.avgGlobalActivePower)} kW`,
      icon: Zap,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      textColor: 'text-blue-600 dark:text-blue-400'
    },
    {
      title: 'Average Voltage',
      value: `${formatNumber(statistics.avgVoltage)} V`,
      icon: TrendingUp,
      color: 'bg-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      textColor: 'text-green-600 dark:text-green-400'
    },
    {
      title: 'Max Power Usage',
      value: `${formatNumber(statistics.maxGlobalActivePower)} kW`,
      icon: Activity,
      color: 'bg-red-500',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      textColor: 'text-red-600 dark:text-red-400'
    },
    {
      title: 'Total Records',
      value: statistics.totalRecords?.toLocaleString() || '0',
      icon: Calendar,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      textColor: 'text-purple-600 dark:text-purple-400'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div key={index} className={`${card.bgColor} rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {card.title}
                </p>
                <p className={`text-2xl font-bold ${card.textColor} mt-2`}>
                  {card.value}
                </p>
              </div>
              <div className={`${card.color} p-3 rounded-full`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
