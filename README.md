# FRED Economic Indicators Dashboard

A Next.js application that displays real-time economic data from the Federal Reserve Economic Data (FRED) system.

## Features

- 📊 Interactive charts displaying:
  - Consumer Price Index (CPI) - Last 5 years
  - Unemployment Rate
  - 10-Year Treasury Bond Yields
  - 3-Month Treasury Rates
- 🎨 Clean, responsive UI built with Tailwind CSS
- 📈 Real-time data from FRED API
- 🔄 Dynamic data loading with loading states

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A FRED API key (free)

### 1. Get Your FRED API Key

1. Visit [https://fred.stlouisfed.org/](https://fred.stlouisfed.org/)
2. Click "My Account" → "API Keys"
3. Request an API key (it's free and instant)
4. Copy your 32-character API key

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Update the `.env.local` file in the root directory with your API key:

```bash
NEXT_PUBLIC_FRED_API_KEY=your_actual_api_key_here
```

Replace `your_actual_api_key_here` with your FRED API key from step 1.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework:** Next.js 15
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** Lucide React
- **Data Source:** FRED API

## Data Sources

The application fetches data from these FRED series:

- `CPIAUCSL` - Consumer Price Index for All Urban Consumers
- `UNRATE` - Unemployment Rate
- `DGS10` - 10-Year Treasury Constant Maturity Rate
- `DGS3MO` - 3-Month Treasury Constant Maturity Rate

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## License

MIT
