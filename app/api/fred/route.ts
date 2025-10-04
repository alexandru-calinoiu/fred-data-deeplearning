import { NextRequest, NextResponse } from 'next/server';

const FRED_API_BASE = 'https://api.stlouisfed.org/fred';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const seriesId = searchParams.get('series');
  const startDate = searchParams.get('start');
  const endDate = searchParams.get('end');

  if (!seriesId) {
    return NextResponse.json(
      { error: 'Series ID is required' },
      { status: 400 }
    );
  }

  const apiKey = process.env.NEXT_PUBLIC_FRED_API_KEY;

  if (!apiKey || apiKey === 'your_api_key_here') {
    return NextResponse.json(
      { error: 'FRED API key not configured' },
      { status: 500 }
    );
  }

  const params = new URLSearchParams({
    series_id: seriesId,
    api_key: apiKey,
    file_type: 'json',
  });

  if (startDate) params.append('observation_start', startDate);
  if (endDate) params.append('observation_end', endDate);

  try {
    const response = await fetch(
      `${FRED_API_BASE}/series/observations?${params.toString()}`
    );

    if (!response.ok) {
      throw new Error(`FRED API error: ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error(`Error fetching FRED series ${seriesId}:`, error);
    return NextResponse.json(
      { error: 'Failed to fetch data from FRED' },
      { status: 500 }
    );
  }
}
