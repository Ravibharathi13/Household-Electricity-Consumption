import Papa from 'papaparse';
import { format, parse, isValid } from 'date-fns';

export const parseCSV = (csvText) => {
  const result = Papa.parse(csvText, {
    header: true,
    delimiter: ';',
    skipEmptyLines: true,
    dynamicTyping: true,
    transformHeader: (header) => header.trim(),
    transform: (value, field) => {
      if (field === 'Date' || field === 'Time') {
        return value;
      }
      return value === '?' ? null : parseFloat(value) || value;
    }
  });

  return result.data
    .filter(row => row.Date && row.Time)
    .map(row => {
      const dateStr = row.Date;
      const timeStr = row.Time;
      const dateTimeStr = `${dateStr} ${timeStr}`;
      
      let parsedDate;
      try {
        parsedDate = parse(dateTimeStr, 'dd/MM/yyyy HH:mm:ss', new Date());
        if (!isValid(parsedDate)) {
          parsedDate = parse(dateTimeStr, 'MM/dd/yyyy HH:mm:ss', new Date());
        }
      } catch (error) {
        console.warn('Date parsing error:', dateTimeStr);
        parsedDate = new Date();
      }

      return {
        ...row,
        datetime: parsedDate,
        Global_active_power: row.Global_active_power || 0,
        Global_reactive_power: row.Global_reactive_power || 0,
        Voltage: row.Voltage || 0,
        Global_intensity: row.Global_intensity || 0,
        Sub_metering_1: row.Sub_metering_1 || 0,
        Sub_metering_2: row.Sub_metering_2 || 0,
        Sub_metering_3: row.Sub_metering_3 || 0
      };
    })
    .sort((a, b) => a.datetime - b.datetime);
};

export const filterDataByDateRange = (data, startDate, endDate) => {
  if (!startDate || !endDate) return data;
  
  return data.filter(row => {
    const rowDate = new Date(row.datetime);
    return rowDate >= startDate && rowDate <= endDate;
  });
};

export const aggregateDataByDay = (data) => {
  const dailyData = {};
  
  data.forEach(row => {
    const dateKey = format(new Date(row.datetime), 'yyyy-MM-dd');
    
    if (!dailyData[dateKey]) {
      dailyData[dateKey] = {
        date: dateKey,
        Global_active_power: [],
        Global_reactive_power: [],
        Voltage: [],
        Global_intensity: [],
        Sub_metering_1: [],
        Sub_metering_2: [],
        Sub_metering_3: [],
        count: 0
      };
    }
    
    dailyData[dateKey].Global_active_power.push(row.Global_active_power);
    dailyData[dateKey].Global_reactive_power.push(row.Global_reactive_power);
    dailyData[dateKey].Voltage.push(row.Voltage);
    dailyData[dateKey].Global_intensity.push(row.Global_intensity);
    dailyData[dateKey].Sub_metering_1.push(row.Sub_metering_1);
    dailyData[dateKey].Sub_metering_2.push(row.Sub_metering_2);
    dailyData[dateKey].Sub_metering_3.push(row.Sub_metering_3);
    dailyData[dateKey].count++;
  });
  
  return Object.values(dailyData).map(day => ({
    date: day.date,
    avgGlobal_active_power: day.Global_active_power.reduce((a, b) => a + b, 0) / day.count,
    avgGlobal_reactive_power: day.Global_reactive_power.reduce((a, b) => a + b, 0) / day.count,
    avgVoltage: day.Voltage.reduce((a, b) => a + b, 0) / day.count,
    avgGlobal_intensity: day.Global_intensity.reduce((a, b) => a + b, 0) / day.count,
    totalSub_metering_1: day.Sub_metering_1.reduce((a, b) => a + b, 0),
    totalSub_metering_2: day.Sub_metering_2.reduce((a, b) => a + b, 0),
    totalSub_metering_3: day.Sub_metering_3.reduce((a, b) => a + b, 0),
    count: day.count
  }));
};

export const calculateStatistics = (data) => {
  if (!data || data.length === 0) {
    return {
      totalRecords: 0,
      avgGlobalActivePower: 0,
      avgVoltage: 0,
      maxGlobalActivePower: 0,
      minVoltage: 0,
      totalSubMetering1: 0,
      totalSubMetering2: 0,
      totalSubMetering3: 0
    };
  }

  const validData = data.filter(row => 
    row.Global_active_power !== null && 
    row.Voltage !== null &&
    !isNaN(row.Global_active_power) &&
    !isNaN(row.Voltage)
  );

  return {
    totalRecords: data.length,
    avgGlobalActivePower: validData.reduce((sum, row) => sum + row.Global_active_power, 0) / validData.length,
    avgVoltage: validData.reduce((sum, row) => sum + row.Voltage, 0) / validData.length,
    maxGlobalActivePower: Math.max(...validData.map(row => row.Global_active_power)),
    minVoltage: Math.min(...validData.map(row => row.Voltage)),
    totalSubMetering1: data.reduce((sum, row) => sum + (row.Sub_metering_1 || 0), 0),
    totalSubMetering2: data.reduce((sum, row) => sum + (row.Sub_metering_2 || 0), 0),
    totalSubMetering3: data.reduce((sum, row) => sum + (row.Sub_metering_3 || 0), 0)
  };
};

export const formatNumber = (num, decimals = 2) => {
  if (num === null || num === undefined || isNaN(num)) return 'N/A';
  return Number(num).toFixed(decimals);
};

export const formatDateTime = (date) => {
  if (!date) return 'N/A';
  return format(new Date(date), 'MMM dd, yyyy HH:mm');
};
