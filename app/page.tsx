'use client';

import { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Briefcase, Home as HomeIcon, ShoppingCart, Globe } from 'lucide-react';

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

// CPI - last five years (2019-2024)
const cpiData = [
  { date: 'Jan 2019', value: 2.0 },
  { date: 'Jul 2019', value: 1.8 },
  { date: 'Jan 2020', value: 2.5 },
  { date: 'Jul 2020', value: 1.0 },
  { date: 'Jan 2021', value: 1.4 },
  { date: 'May 2021', value: 5.0 },
  { date: 'Sep 2021', value: 5.4 },
  { date: 'Jan 2022', value: 7.5 },
  { date: 'May 2022', value: 8.6 },
  { date: 'Sep 2022', value: 8.2 },
  { date: 'Jan 2023', value: 6.4 },
  { date: 'May 2023', value: 4.0 },
  { date: 'Sep 2023', value: 3.7 },
  { date: 'Jan 2024', value: 3.1 },
];

// Unemployment Rate (Q1 2020 - Q1 2024)
const unemploymentData = [
  { date: 'Q1 2020', value: 3.8 },
  { date: 'Q2 2020', value: 13.0 },
  { date: 'Q3 2020', value: 8.8 },
  { date: 'Q4 2020', value: 6.8 },
  { date: 'Q1 2021', value: 6.2 },
  { date: 'Q2 2021', value: 5.9 },
  { date: 'Q3 2021', value: 5.1 },
  { date: 'Q4 2021', value: 4.2 },
  { date: 'Q1 2022', value: 3.8 },
  { date: 'Q2 2022', value: 3.6 },
  { date: 'Q3 2022', value: 3.6 },
  { date: 'Q4 2022', value: 3.6 },
  { date: 'Q1 2023', value: 3.5 },
  { date: 'Q2 2023', value: 3.6 },
  { date: 'Q3 2023', value: 3.8 },
  { date: 'Q4 2023', value: 3.7 },
  { date: 'Q1 2024', value: 3.9 },
];

// 10-Year Interest Rates
const interestRate10Year = [
  { date: 'Jan 2019', value: 2.7 },
  { date: 'Jul 2019', value: 2.0 },
  { date: 'Jan 2020', value: 1.5 },
  { date: 'Jul 2020', value: 0.6 },
  { date: 'Jan 2021', value: 1.1 },
  { date: 'Jul 2021', value: 1.3 },
  { date: 'Jan 2022', value: 1.8 },
  { date: 'Jul 2022', value: 2.8 },
  { date: 'Jan 2023', value: 3.5 },
  { date: 'Jul 2023', value: 3.8 },
  { date: 'Jan 2024', value: 4.1 },
  { date: 'Jul 2024', value: 4.2 },
];

// 3-Month Interest Rates
const interestRate3Month = [
  { date: 'Jan 2019', value: 2.4 },
  { date: 'Jan 2020', value: 1.6 },
  { date: 'Jan 2021', value: 0.1 },
  { date: 'Jul 2021', value: 0.05 },
  { date: 'Jan 2022', value: 0.2 },
  { date: 'Jul 2022', value: 2.1 },
  { date: 'Jan 2023', value: 4.5 },
  { date: 'Jul 2023', value: 5.3 },
  { date: 'Jan 2024', value: 5.4 },
  { date: 'Jul 2024', value: 5.2 },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState('key');

  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar */}
      <aside className="w-60 bg-white border-r border-gray-200 flex flex-col">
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
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
                <svg
                  className="ml-auto"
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

          {activeSection === 'key' && (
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

          {activeSection === 'inflation' && (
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

          {activeSection === 'employment' && (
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

          {activeSection === 'rates' && (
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

          {(activeSection === 'growth' || activeSection === 'exchange' || activeSection === 'housing' || activeSection === 'spending') && (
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
