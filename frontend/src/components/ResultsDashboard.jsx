import React from 'react';
import ScoreCard from './ScoreCard';
import ChartsSection from './ChartsSection';
import RecommendationsList from './RecommendationsList';

/**
 * ResultsDashboard Component
 * Acts as the master layout for displaying all scan results once an analysis is complete.
 */
export default function ResultsDashboard({ result }) {
  if (!result) return null;

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 pb-12">
      {/* Result Header */}
      <div className="text-center mb-8 animate-fade-in-up">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Analysis Results
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Report generated for <a href={result.url} target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium">{result.url}</a>
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
          Scanned on {new Date(result.analyzedAt).toLocaleString('en-US')}
        </p>
      </div>

      {/* Statistics and Grades */}
      <ScoreCard result={result} />
      
      {/* Charts and Performance */}
      <ChartsSection result={result} />
      
      {/* Actionable Advice */}
      <RecommendationsList recommendations={result.recommendations} />
      
      {/* Reset Action */}
      <div className="text-center pt-6 animate-fade-in-up">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-emerald-600 dark:text-emerald-400 font-medium hover:text-emerald-700 dark:hover:text-emerald-300 flex items-center justify-center gap-2 mx-auto transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
          New Analysis
        </button>
      </div>
    </div>
  );
}