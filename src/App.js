import React, { useState, useEffect } from 'react';
import { BarChart3, Zap, TrendingUp, Calendar, Filter, Moon, Sun } from 'lucide-react';
import { parseCSV, filterDataByDateRange, calculateStatistics } from './utils/dataProcessor';
import { PowerConsumptionChart } from './components/PowerConsumptionChart';
import { VoltageChart } from './components/VoltageChart';
import { SubMeteringChart } from './components/SubMeteringChart';
import { PowerVoltageScatter } from './components/PowerVoltageScatter';
import { HourlyConsumptionPattern } from './components/HourlyConsumptionPattern';
import { StatisticsCards } from './components/StatisticsCards';
import { DateFilter } from './components/DateFilter';
import { ExportButton } from './components/ExportButton';

function App() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [dateRange, setDateRange] = useState({ start: null, end: null });
  const [statistics, setStatistics] = useState({});

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (data.length > 0) {
      const filtered = dateRange.start && dateRange.end 
        ? filterDataByDateRange(data, dateRange.start, dateRange.end)
        : data;
      setFilteredData(filtered);
      setStatistics(calculateStatistics(filtered));
    }
  }, [data, dateRange]);

  const loadData = async () => {
    try {
      setLoading(true);
      setLoadingProgress(0);
      const response = await fetch('/household_power_consumption.txt');
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let csvText = '';
      let chunkSize = 0;
      const totalSize = 132960755; // Known file size
      let loadedSize = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        csvText += chunk;
        loadedSize += value.length;
        chunkSize += value.length;
        
        // Update progress
        const progress = Math.min(95, Math.floor((loadedSize / totalSize) * 100));
        setLoadingProgress(progress);
        
        // Process in chunks to avoid memory issues
        if (chunkSize > 1000000) { // Process every 1MB
          chunkSize = 0;
          // Force garbage collection if available
          if (window.gc) window.gc();
        }
      }

      setLoadingProgress(100);

      // Parse the complete CSV
      const parsedData = parseCSV(csvText);
      
      // Take only the most recent data for better performance (last 100,000 records)
      const recentData = parsedData.slice(-100000);
      setData(recentData);
      setLoading(false);
    } catch (error) {
      console.error('Error loading data:', error);
      setLoading(false);
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg max-w-md mx-4">
          <div className="loading-spinner mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Loading Electricity Data
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Processing large dataset (132MB)...
          </p>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${loadingProgress}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {loadingProgress}% complete
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-white dark:bg-gray-900 min-h-screen">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Zap className="h-8 w-8 text-yellow-500" />
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Household Electricity Dashboard
                </h1>
              </div>
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                {darkMode ? (
                  <Sun className="h-5 w-5 text-yellow-400" />
                ) : (
                  <Moon className="h-5 w-5 text-gray-600" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Statistics Cards */}
          <StatisticsCards statistics={statistics} />

          {/* Filters */}
          <div className="mb-8 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Filters
              </h2>
              <ExportButton data={filteredData} />
            </div>
            <DateFilter 
              data={data} 
              dateRange={dateRange} 
              setDateRange={setDateRange} 
            />
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Power Consumption Chart */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                Power Consumption Over Time
              </h3>
              <PowerConsumptionChart data={filteredData} darkMode={darkMode} />
            </div>

            {/* Voltage Chart */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Voltage Levels
              </h3>
              <VoltageChart data={filteredData} darkMode={darkMode} />
            </div>

            {/* Hourly Consumption Pattern */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Hourly Consumption Pattern
              </h3>
              <HourlyConsumptionPattern data={filteredData} darkMode={darkMode} />
            </div>

            {/* Power vs Voltage Scatter Plot */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Zap className="h-5 w-5 mr-2" />
                Power vs Voltage Relationship
              </h3>
              <PowerVoltageScatter data={filteredData} darkMode={darkMode} />
            </div>

            {/* Sub Metering Chart */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 lg:col-span-2">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Energy Sub-Metering Analysis
              </h3>
              <SubMeteringChart data={filteredData} darkMode={darkMode} />
            </div>
          </div>

          {/* Data Summary */}
          <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Data Summary
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-500 dark:text-gray-400">Total Records:</span>
                <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                  {filteredData.length.toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Date Range:</span>
                <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                  {filteredData.length > 0 ? 
                    `${new Date(filteredData[0].datetime).toLocaleDateString()} - ${new Date(filteredData[filteredData.length - 1].datetime).toLocaleDateString()}` 
                    : 'N/A'}
                </span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Avg Power:</span>
                <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                  {statistics.avgGlobalActivePower?.toFixed(2) || 'N/A'} kW
                </span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Avg Voltage:</span>
                <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                  {statistics.avgVoltage?.toFixed(2) || 'N/A'} V
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
