import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

/**
 * ChartsSection Component
 * Visualizes the weight of various resource types and Core Web Vitals.
 */
export default function ChartsSection({ result }) {
  const { resources, performance } = result;

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Preparation for Resource Pie Chart
  const pieData = [
    { name: 'Images', value: resources.breakdown.images, color: '#10b981' },
    { name: 'Scripts', value: resources.breakdown.scripts, color: '#3b82f6' },
    { name: 'CSS', value: resources.breakdown.stylesheets, color: '#8b5cf6' },
    { name: 'Other', value: resources.breakdown.other, color: '#f59e0b' },
  ].filter(item => item.value > 0);

  // Preparation for Performance Bar Chart
  const performanceData = [
    { name: 'FCP', value: performance.metrics.fcp, unit: 'ms', optimal: 1800 },
    { name: 'LCP', value: performance.metrics.lcp, unit: 'ms', optimal: 2500 },
    { name: 'TBT', value: performance.metrics.tbt, unit: 'ms', optimal: 200 },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700">
          <p className="font-semibold text-gray-800 dark:text-white">{payload[0].name}</p>
          <p className="text-emerald-600 dark:text-emerald-400">{formatBytes(payload[0].value)}</p>
        </div>
      );
    }
    return null;
  };

  const PerformanceTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700">
          <p className="font-semibold text-gray-800 dark:text-white">{payload[0].payload.name}</p>
          <p className="text-blue-600 dark:text-blue-400">{payload[0].value} {payload[0].payload.unit}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs">Optimal: &lt; {payload[0].payload.optimal} {payload[0].payload.unit}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      {/* Weight Distribution Chart */}
      <div className="glass-card rounded-2xl p-6 animate-fade-in-up">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
          <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
          </svg>
          Weight Distribution
        </h3>
        
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={pieData} cx="50%" cy="50%" labelLine={false} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} outerRadius={100} dataKey="value">
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          {pieData.map((item) => (
            <div key={item.name} className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }}></div>
              <span className="text-gray-600 dark:text-gray-300">{item.name}</span>
              <span className="font-semibold text-gray-800 dark:text-white ml-auto">{formatBytes(item.value)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Metrics Chart */}
      <div className="glass-card rounded-2xl p-6 animate-fade-in-up">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Performance Metrics
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:opacity-20" />
            <XAxis dataKey="name" tick={{ fill: '#9ca3af' }} />
            <YAxis tick={{ fill: '#9ca3af' }} />
            <Tooltip content={<PerformanceTooltip />} />
            <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>

        {/* Legend/Info for Performance */}
        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-xs text-blue-800 dark:text-blue-300">
            <span className="font-semibold">FCP</span>: First Contentful Paint • 
            <span className="font-semibold"> LCP</span>: Largest Contentful Paint • 
            <span className="font-semibold"> TBT</span>: Total Blocking Time
          </p>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-3 rounded-lg border border-green-200 dark:border-green-800/50">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Performance Score</p>
            <p className="text-2xl font-bold text-green-700 dark:text-green-400">{performance.lighthouseScore}</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-3 rounded-lg border border-blue-200 dark:border-blue-800/50">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Best Practices</p>
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">{performance.bestPracticesScore}</p>
          </div>
        </div>
      </div>
    </div>
  );
}