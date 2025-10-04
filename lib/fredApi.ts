export interface FredDataPoint {
  date: string;
  value: string;
}

export interface FredResponse {
  observations: FredDataPoint[];
}

/**
 * Fetch data from FRED API for a specific series via our Next.js API route
 * @param seriesId - The FRED series ID (e.g., 'CPIAUCSL', 'UNRATE')
 * @param startDate - Start date in YYYY-MM-DD format
 * @param endDate - End date in YYYY-MM-DD format
 */
export async function fetchFredSeries(
  seriesId: string,
  startDate?: string,
  endDate?: string
): Promise<FredDataPoint[]> {
  const params = new URLSearchParams({
    series: seriesId,
  });

  if (startDate) params.append('start', startDate);
  if (endDate) params.append('end', endDate);

  try {
    const response = await fetch(`/api/fred?${params.toString()}`);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data: FredResponse = await response.json();
    return data.observations.filter(obs => obs.value !== '.');
  } catch (error) {
    console.error(`Error fetching FRED series ${seriesId}:`, error);
    return [];
  }
}

/**
 * Fetch CPI data (last 5 years)
 */
export async function fetchCPIData() {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setFullYear(startDate.getFullYear() - 5);

  const data = await fetchFredSeries(
    'CPIAUCSL',
    startDate.toISOString().split('T')[0],
    endDate.toISOString().split('T')[0]
  );

  return data.map(item => ({
    date: formatDate(item.date),
    value: parseFloat(item.value),
  }));
}

/**
 * Fetch Unemployment Rate data (Q1 2020 - present)
 */
export async function fetchUnemploymentData() {
  const data = await fetchFredSeries('UNRATE', '2020-01-01');

  // Convert to quarterly data
  const quarterlyData: { [key: string]: number[] } = {};

  data.forEach(item => {
    const date = new Date(item.date);
    const year = date.getFullYear();
    const month = date.getMonth();
    const quarter = Math.floor(month / 3) + 1;
    const key = `Q${quarter} ${year}`;

    if (!quarterlyData[key]) {
      quarterlyData[key] = [];
    }
    quarterlyData[key].push(parseFloat(item.value));
  });

  return Object.keys(quarterlyData).map(key => ({
    date: key,
    value: quarterlyData[key].reduce((a, b) => a + b, 0) / quarterlyData[key].length,
  }));
}

/**
 * Fetch 10-Year Interest Rate data
 */
export async function fetch10YearRateData() {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setFullYear(startDate.getFullYear() - 6);

  const data = await fetchFredSeries(
    'DGS10',
    startDate.toISOString().split('T')[0],
    endDate.toISOString().split('T')[0]
  );

  // Sample every 30 days to reduce data points
  return data
    .filter((_, index) => index % 30 === 0)
    .map(item => ({
      date: formatDate(item.date),
      value: parseFloat(item.value),
    }));
}

/**
 * Fetch 3-Month Interest Rate data
 */
export async function fetch3MonthRateData() {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setFullYear(startDate.getFullYear() - 6);

  const data = await fetchFredSeries(
    'DGS3MO',
    startDate.toISOString().split('T')[0],
    endDate.toISOString().split('T')[0]
  );

  // Sample every 30 days to reduce data points
  return data
    .filter((_, index) => index % 30 === 0)
    .map(item => ({
      date: formatDate(item.date),
      value: parseFloat(item.value),
    }));
}

/**
 * Format date for display
 */
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const month = date.toLocaleString('en-US', { month: 'short' });
  const year = date.getFullYear();
  return `${month} ${year}`;
}
