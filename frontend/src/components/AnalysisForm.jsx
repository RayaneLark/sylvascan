import React, { useState } from 'react';

/**
 * AnalysisForm Component
 * Handles the user input for the website URL and the grid carbon intensity region.
 */
export default function AnalysisForm({ onAnalyze, loading }) {
  const [url, setUrl] = useState('');
  const [region, setRegion] = useState('world');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url.trim()) onAnalyze(url.trim(), region);
  };

  // Example sites for quick testing
  const exampleSites = [
    { name: 'Google', url: 'https://www.google.com' },
    { name: 'Wikipedia', url: 'https://www.wikipedia.org' },
    { name: 'GitHub', url: 'https://github.com' },
  ];

  return (
    <div className="glass-card rounded-2xl p-8 mb-8 animate-fade-in-up">
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* URL Input Field */}
        <div>
          <label htmlFor="url" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
            Website URL to analyze
          </label>
          <input
            type="url"
            id="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-gray-800 dark:text-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 outline-none transition-all duration-300"
            required
            disabled={loading}
          />
        </div>

        {/* Region Selection - Modern Interactive Cards Instead of Dropdown */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
            Server Region
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Global Option */}
            <button
              type="button"
              onClick={() => setRegion('world')}
              disabled={loading}
              className={`relative p-4 rounded-xl border-2 text-left transition-all duration-300 flex flex-col gap-1 ${
                region === 'world'
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 dark:border-emerald-500'
                  : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-emerald-200 dark:hover:border-slate-500'
              } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">🌍</span>
                {region === 'world' && (
                  <svg className="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className="font-semibold text-gray-800 dark:text-white mt-2">Global Average</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">Carbon Intensity: 475g CO₂/kWh</span>
            </button>

            {/* Europe Option */}
            <button
              type="button"
              onClick={() => setRegion('eu')}
              disabled={loading}
              className={`relative p-4 rounded-xl border-2 text-left transition-all duration-300 flex flex-col gap-1 ${
                region === 'eu'
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 dark:border-emerald-500'
                  : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-emerald-200 dark:hover:border-slate-500'
              } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">🇪🇺</span>
                {region === 'eu' && (
                  <svg className="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className="font-semibold text-gray-800 dark:text-white mt-2">Europe</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">Carbon Intensity: 295g CO₂/kWh</span>
            </button>
            
          </div>
        </div>

        {/* Action Button */}
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none mt-4"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-3">
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Analyzing...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>Scan Website</span>
            </div>
          )}
        </button>
      </form>

      {/* Quick Access Test Buttons */}
      <div className="mt-8 pt-6 border-t border-gray-200 dark:border-slate-700">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Try these examples:</p>
        <div className="flex flex-wrap gap-2">
          {exampleSites.map((site) => (
            <button
              key={site.url}
              onClick={() => setUrl(site.url)}
              className="px-3 py-1.5 text-sm bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors border border-emerald-200 dark:border-emerald-800/50"
              disabled={loading}
            >
              {site.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}