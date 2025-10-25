'use client';

import { useState } from 'react';
import { useEvents } from '../contexts/EventContext';
import { generateSkillsSummary, SkillsSummary as SummaryType } from '../services/geminiService';

export default function SkillsSummary() {
  const { getYearlySkills } = useEvents();
  const [summary, setSummary] = useState<SummaryType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateSummary = async () => {
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    if (!apiKey) {
      setError('Gemini API key is not configured. Please add NEXT_PUBLIC_GEMINI_API_KEY to your .env.local file.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const yearlySkills = getYearlySkills();
      const result = await generateSkillsSummary(yearlySkills, apiKey);
      setSummary(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate summary');
      setSummary(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-6 pb-6">
      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6">
        {/* Header */}
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-900 mb-1">AI-Powered Insights</h3>
          <p className="text-xs text-gray-400">Skills and personality analysis by Gemini AI</p>
        </div>

        {/* Generate Button */}
        {!summary && !loading && (
          <div className="mb-4">
            <button
              onClick={handleGenerateSummary}
              className="w-full px-4 py-3 bg-yellow-400 text-gray-900 text-sm font-medium rounded-lg hover:bg-yellow-500 transition-colors"
            >
              Generate AI Summary
            </button>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-400"></div>
          </div>
        )}

        {/* Summary Display */}
        {summary && !loading && (
          <div className="space-y-4">
            {/* Skills Summary */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-gray-900"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h4 className="font-bold text-gray-900">Skills Summary</h4>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed pl-8">{summary.skills}</p>
            </div>

            {/* Personality Insights */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-orange-400 rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <h4 className="font-bold text-gray-900">Personality Insights</h4>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed pl-8">{summary.personality}</p>
            </div>

            {/* Regenerate Button */}
            <div className="pt-2">
              <button
                onClick={() => setSummary(null)}
                className="text-xs text-gray-500 hover:text-gray-700 underline"
              >
                Regenerate Summary
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
