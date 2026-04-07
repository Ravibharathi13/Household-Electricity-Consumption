# Household Electricity Consumption Dashboard

A modern, interactive web application for visualizing household electricity consumption data with React and Chart.js.

## Features

- **Interactive Visualizations**: 5 different chart types for comprehensive data analysis
- **Real-time Filtering**: Date range filtering with preset options
- **Dark/Light Mode**: Toggle between themes
- **Export Functionality**: Download filtered data as CSV or JSON
- **Responsive Design**: Works seamlessly on all devices
- **Performance Optimized**: Handles large datasets efficiently

## Charts Included

1. **Power Consumption Over Time** - Line chart showing active and reactive power
2. **Voltage Levels** - Voltage fluctuations over time
3. **Hourly Consumption Pattern** - Bar chart with color-coded intensity
4. **Power vs Voltage Relationship** - Scatter plot analyzing correlation
5. **Energy Sub-Metering Analysis** - Stacked bar chart by household area

## Technology Stack

- **React 18** - Modern React with hooks
- **Chart.js** - Interactive charting library
- **Tailwind CSS** - Utility-first CSS framework
- **Papa Parse** - CSV parsing library
- **Date-fns** - Date manipulation utilities

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Ravibharathi13/Household-Electricity-Consumption.git
cd Household-Electricity-Consumption
```

2. Install dependencies:
```bash
npm install
```

3. Add your data file:
   - Place your `household_power_consumption.txt` file in the `public/` directory
   - The file should contain columns: Date, Time, Global_active_power, Global_reactive_power, Voltage, Global_intensity, Sub_metering_1, Sub_metering_2, Sub_metering_3

4. Start the development server:
```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Data Format

The application expects CSV data with the following columns:
- `Date` (DD/MM/YYYY format)
- `Time` (HH:MM:SS format)
- `Global_active_power` (kW)
- `Global_reactive_power` (kW)
- `Voltage` (V)
- `Global_intensity` (A)
- `Sub_metering_1` (Wh) - Kitchen
- `Sub_metering_2` (Wh) - Laundry
- `Sub_metering_3` (Wh) - Water heater/AC

## Features Details

### Data Filtering
- Preset ranges: Last 7 days, 30 days, 90 days, 6 months, 1 year
- Custom date range selection
- Real-time statistics updates

### Export Options
- CSV export with filtered data
- JSON export for programmatic use
- Includes all relevant columns

### Performance Optimizations
- Chunked data loading for large files
- Memory-efficient processing
- Progressive loading with progress indicator
- Data sampling for scatter plots

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Deployment

The application can be deployed to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For issues and questions, please open an issue on the GitHub repository.

---

**Note**: The dataset file is not included in the repository due to its large size. Please add your own `household_power_consumption.txt` file to the `public/` directory before running the application.
