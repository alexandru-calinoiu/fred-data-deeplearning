'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Briefcase, Home as HomeIcon, ShoppingCart, Globe } from 'lucide-react';
import { fetchCPIData, fetchUnemploymentData, fetch10YearRateData, fetch3MonthRateData } from '@/lib/fredApi';

const menuItems = [
  { id: 'key', label: 'Key Indicators', icon: TrendingUp },
  { id: 'inflation', label: 'Inflation', icon: TrendingUp },
  { id: 'employment', label: 'Employment', icon: Briefcase },
  { id: 'rates', label: 'Interest Rates', icon: TrendingDown },
  { id: 'growth', label: 'Economic Growth', icon: TrendingUp },
  { id: 'exchange', label: 'Exchange Rates', icon: Globe },
  { id: 'housing', label: 'Housing', icon: HomeIcon },
  { id: 'spending', label: 'Consumer Spending', icon: ShoppingCart },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState('key');
  const [cpiData, setCpiData] = useState<Array<{ date: string; value: number }>>([]);
  const [unemploymentData, setUnemploymentData] = useState<Array<{ date: string; value: number }>>([]);
  const [interestRate10Year, setInterestRate10Year] = useState<Array<{ date: string; value: number }>>([]);
  const [interestRate3Month, setInterestRate3Month] = useState<Array<{ date: string; value: number }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [cpi, unemployment, rate10y, rate3m] = await Promise.all([
          fetchCPIData(),
          fetchUnemploymentData(),
          fetch10YearRateData(),
          fetch3MonthRateData(),
        ]);

        setCpiData(cpi);
        setUnemploymentData(unemployment);
        setInterestRate10Year(rate10y);
        setInterestRate3Month(rate3m);
      } catch (error) {
        console.error('Error loading FRED data:', error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-semibold text-gray-900">FRED Indicators</h1>
          <p className="text-sm text-gray-500 mt-1">Economic Data Dashboard</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon size={20} className="flex-shrink-0" />
                <span className="font-medium text-sm whitespace-nowrap">{item.label}</span>
                <svg
                  className="ml-auto flex-shrink-0"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {isActive ? (
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <path
                      d="M7.5 15L12.5 10L7.5 5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </svg>
              </button>
            );
          })}
        </nav>

        <div className="p-6 border-t border-gray-200 text-xs text-gray-500">
          Data provided by Federal Reserve Economic Data (FRED)
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">
              Economic Indicators Dashboard
            </h2>
            <p className="text-lg text-gray-600">
              Real-time economic data from the Federal Reserve Economic Data (FRED) system
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="mt-4 text-gray-600">Loading FRED data...</p>
              </div>
            </div>
          ) : activeSection === 'key' && (
            <div className="grid gap-6">
              {/* Top Row: CPI & Unemployment */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold mb-4">CPI - last five years</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={cpiData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold mb-4">Infra-Annual Labor Statistics: Unemployment Rate Total</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={unemploymentData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Bottom Row: Interest Rates */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold mb-4">Interest Rates: Long-Term Government Bond Yields: 10-Year</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={interestRate10Year}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold mb-4">Interest Rates: 3-Month or 90-Day Rates and Yields</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={interestRate3Month}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {!loading && activeSection === 'inflation' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-4">CPI - last five years</h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={cpiData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {!loading && activeSection === 'employment' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-4">Infra-Annual Labor Statistics: Unemployment Rate Total</h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={unemploymentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {!loading && activeSection === 'rates' && (
            <div className="grid gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-xl font-semibold mb-4">Interest Rates: Long-Term Government Bond Yields: 10-Year</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={interestRate10Year}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-xl font-semibold mb-4">Interest Rates: 3-Month or 90-Day Rates and Yields</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={interestRate3Month}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {!loading && (activeSection === 'growth' || activeSection === 'exchange' || activeSection === 'housing' || activeSection === 'spending') && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-4">
                {menuItems.find(m => m.id === activeSection)?.label} Data
              </h3>
              <p className="text-gray-600">
                Detailed {menuItems.find(m => m.id === activeSection)?.label.toLowerCase()} indicators will be displayed here.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
