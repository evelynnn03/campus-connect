'use client';

import Image from 'next/image';
import BottomNav from '../components/BottomNav';
import SkillsRadarChart from '../components/SkillsRadarChart';
import SkillsSummary from '../components/SkillsSummary';

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-md mx-auto bg-white min-h-screen">
        {/* Header */}
        <div className="bg-white px-6 py-6 border-b border-gray-100">
          <h1 className="text-xl font-semibold text-gray-900">Profile</h1>
        </div>

        {/* Profile Section */}
        <div className="px-6 py-8">
          <div className="flex flex-col items-center">
            {/* Profile Picture */}
            <div className="w-32 h-42 mb-4 bg-gradient-to-br from-yellow-300 to-orange-400 flex items-center justify-center relative">
              {/* Profile Picture */}
              <img 
                src="/profile-picture.jpeg" 
                alt="Profile Picture" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error('Image failed to load:', e);
                }}
              />
            </div>

            {/* Name */}
            <h2 className="text-3xl font-black tracking-wide" style={{ color: '#EAB308' }}>
              JOHN LIM
            </h2>
          </div>
        </div>

        {/* Skills Overview Card */}
        <div className="px-6 pb-6">
          <div className="bg-gray-50 rounded-2xl p-6">
            {/* Skills Header */}
            <div className="mb-4">
              <h3 className="text-lg font-bold text-gray-900 mb-1">Skills Overview</h3>
              <p className="text-xs text-gray-400">Highlighting my main skills and expertise</p>
            </div>

            {/* Radar Chart */}
            <SkillsRadarChart />
          </div>
        </div>

        {/* AI-Powered Skills Summary */}
        <SkillsSummary />
      </div>

      <BottomNav />
    </div>
  );
}
