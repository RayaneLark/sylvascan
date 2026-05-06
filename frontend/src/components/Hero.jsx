import React from 'react';

/**
 * Hero Component
 * Displays the main branding, title, and a high-level summary of the tool's capabilities.
 */
export default function Hero() {
  return (
    <div className="text-center mb-12 animate-fade-in-up">
      {/* Animated Logo Icon */}
      <div className="flex items-center justify-center mb-6">
        <div className="relative">
          <div className="absolute inset-0 bg-emerald-400 rounded-full blur-2xl opacity-30 animate-pulse-slow"></div>
          <div className="relative bg-gradient-to-br from-emerald-500 to-teal-600 p-4 rounded-2xl shadow-2xl">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>
      
      <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent mb-4">
        SylvaScan
      </h1>
      
      <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-2 font-medium transition-colors">
        Web Carbon Footprint Calculator
      </p>
      
      <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto transition-colors">
        Analyze the environmental impact of your website and discover how to make it more sustainable.
      </p>
      
      {/* Key Feature Badges */}
      <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-gray-600 dark:text-gray-400">Lighthouse Analysis</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse"></div>
          <span className="text-gray-600 dark:text-gray-400">CO₂ Calculation</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
          <span className="text-gray-600 dark:text-gray-400">Recommendations</span>
        </div>
      </div>
    </div>
  );
}