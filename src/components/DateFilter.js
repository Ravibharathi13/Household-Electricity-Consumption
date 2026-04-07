import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import { format, min, max } from 'date-fns';

export const DateFilter = ({ data, dateRange, setDateRange }) => {
  const [showCustomRange, setShowCustomRange] = useState(false);

  if (!data || data.length === 0) {
    return <div className="text-gray-500 dark:text-gray-400">No data available for filtering</div>;
  }

  const allDates = data.map(row => new Date(row.datetime));
  const minDate = min(allDates);
  const maxDate = max(allDates);

  const presetRanges = [
    { label: 'Last 7 days', days: 7 },
    { label: 'Last 30 days', days: 30 },
    { label: 'Last 90 days', days: 90 },
    { label: 'Last 6 months', days: 180 },
    { label: 'Last year', days: 365 }
  ];

  const handlePresetRange = (days) => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    setDateRange({
      start: startDate,
      end: endDate
    });
  };

  const handleCustomRange = (start, end) => {
    setDateRange({ start, end });
    setShowCustomRange(false);
  };

  const clearFilter = () => {
    setDateRange({ start: null, end: null });
    setShowCustomRange(false);
  };

  return (
    <div className="space-y-4">
      {/* Preset Ranges */}
      <div className="flex flex-wrap gap-2">
        {presetRanges.map((range, index) => (
          <button
            key={index}
            onClick={() => handlePresetRange(range.days)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
          >
            {range.label}
          </button>
        ))}
        <button
          onClick={() => setShowCustomRange(!showCustomRange)}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm"
        >
          Custom Range
        </button>
        {(dateRange.start || dateRange.end) && (
          <button
            onClick={clearFilter}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
          >
            Clear Filter
          </button>
        )}
      </div>

      {/* Custom Date Range */}
      {showCustomRange && (
        <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-gray-500" />
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">From:</label>
            <input
              type="date"
              max={format(maxDate, 'yyyy-MM-dd')}
              className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:text-white"
              onChange={(e) => {
                const start = e.target.value ? new Date(e.target.value) : null;
                const end = dateRange.end || maxDate;
                if (start && start <= end) {
                  handleCustomRange(start, end);
                }
              }}
            />
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-gray-500" />
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">To:</label>
            <input
              type="date"
              min={format(minDate, 'yyyy-MM-dd')}
              max={format(maxDate, 'yyyy-MM-dd')}
              className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:text-white"
              onChange={(e) => {
                const end = e.target.value ? new Date(e.target.value) : null;
                const start = dateRange.start || minDate;
                if (end && end >= start) {
                  handleCustomRange(start, end);
                }
              }}
            />
          </div>
        </div>
      )}

      {/* Current Filter Display */}
      {(dateRange.start || dateRange.end) && (
        <div className="text-sm text-gray-600 dark:text-gray-400">
          <span className="font-medium">Active Filter:</span>{' '}
          {dateRange.start && format(dateRange.start, 'MMM dd, yyyy')} - {' '}
          {dateRange.end && format(dateRange.end, 'MMM dd, yyyy')}
        </div>
      )}
    </div>
  );
};
