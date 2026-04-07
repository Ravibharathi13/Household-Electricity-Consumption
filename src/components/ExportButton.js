import React from 'react';
import { Download } from 'lucide-react';

export const ExportButton = ({ data }) => {
  const exportToCSV = () => {
    if (!data || data.length === 0) {
      alert('No data to export');
      return;
    }

    const headers = [
      'Date', 'Time', 'Global_active_power', 'Global_reactive_power', 
      'Voltage', 'Global_intensity', 'Sub_metering_1', 'Sub_metering_2', 'Sub_metering_3'
    ];

    const csvContent = [
      headers.join(','),
      ...data.map(row => [
        new Date(row.datetime).toLocaleDateString(),
        new Date(row.datetime).toLocaleTimeString(),
        row.Global_active_power || 0,
        row.Global_reactive_power || 0,
        row.Voltage || 0,
        row.Global_intensity || 0,
        row.Sub_metering_1 || 0,
        row.Sub_metering_2 || 0,
        row.Sub_metering_3 || 0
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `electricity_consumption_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToJSON = () => {
    if (!data || data.length === 0) {
      alert('No data to export');
      return;
    }

    const jsonContent = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `electricity_consumption_${new Date().toISOString().split('T')[0]}.json`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex space-x-2">
      <button
        onClick={exportToCSV}
        className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
      >
        <Download className="h-4 w-4 mr-2" />
        Export CSV
      </button>
      <button
        onClick={exportToJSON}
        className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
      >
        <Download className="h-4 w-4 mr-2" />
        Export JSON
      </button>
    </div>
  );
};
