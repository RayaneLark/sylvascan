import React from 'react';

/**
 * ScoreCard Component
 * Displays the main "EcoScore", the grade (A-F), and high-level carbon/resource stats.
 */
export default function ScoreCard({ result }) {
  const { score, grade, carbon, resources } = result;

  // Determines the progress bar color based on score
  const getScoreColor = (score) => {
    if (score >= 80) return 'from-emerald-500 to-green-500';
    if (score >= 60) return 'from-yellow-400 to-orange-400';
    return 'from-orange-500 to-red-500';
  };

  // Human-readable file sizes
  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="glass-card rounded-2xl p-8 mb-8 animate-fade-in-up">
      <div className="text-center mb-8">
        {/* Circular Progress Indicator */}
        <div className="inline-flex items-center justify-center mb-4">
          <div className="relative">
            <svg className="w-40 h-40 transform -rotate-90">
              <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="none" className="text-gray-200 dark:text-slate-700" />
              <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="none" strokeDasharray={`${2 * Math.PI * 70}`} strokeDashoffset={`${2 * Math.PI * 70 * (1 - score / 100)}`} className={`bg-gradient-to-r ${getScoreColor(score)} transition-all duration-1000 ease-out`} strokeLinecap="round" style={{ stroke: grade.color }} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-5xl font-bold" style={{ color: grade.color }}>{score}</div>
              <div className="text-gray-500 dark:text-gray-400 text-sm">/ 100</div>
            </div>
          </div>
        </div>

        {/* Grade Badge */}
        <div className="inline-block px-6 py-2 rounded-full text-white font-bold text-2xl shadow-lg mb-2" style={{ backgroundColor: grade.color }}>
          Grade {grade.letter}
        </div>
        <p className="text-lg text-gray-600 dark:text-gray-300 font-medium">{grade.label}</p>
      </div>

      {/* Grid of Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-xl p-6 border border-emerald-100 dark:border-emerald-800/50">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-500 rounded-lg">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-700 dark:text-gray-200">CO₂ per visit</h3>
          </div>
          <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-400">{carbon.perVisit}g</p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl p-6 border border-blue-100 dark:border-blue-800/50">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-500 rounded-lg">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-700 dark:text-gray-200">Total Page Weight</h3>
          </div>
          <p className="text-3xl font-bold text-blue-700 dark:text-blue-400">{formatBytes(resources.totalSize)}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-100 dark:border-purple-800/50">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-500 rounded-lg">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-700 dark:text-gray-200">HTTP Requests</h3>
          </div>
          <p className="text-3xl font-bold text-purple-700 dark:text-purple-400">{resources.requests}</p>
        </div>
      </div>

      {/* Comparisons and Impact Section */}
      <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 rounded-xl">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-amber-600 dark:text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="text-sm">
            <p className="font-semibold text-amber-900 dark:text-amber-200 mb-1">Estimated Annual Impact</p>
            <p className="text-amber-800 dark:text-amber-300">
              Based on 10,000 monthly visits: <span className="font-bold">{carbon.perYear} kg CO₂/year</span>
              <br />
              Equivalent to: <span className="font-bold">{carbon.comparisons.trees} trees</span> planted or{' '}
              <span className="font-bold">{carbon.comparisons.carKm} km</span> driven by car.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}