'use client';

import { useEffect, useState } from 'react';

interface SkillProgressBarProps {
  label: string;
  value: number; // 0-100
  color: string; // Hex color
}

export default function SkillProgressBar({ label, value, color }: SkillProgressBarProps) {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    // Animate the progress bar on mount
    const timeout = setTimeout(() => {
      setAnimatedValue(value);
    }, 100);

    return () => clearTimeout(timeout);
  }, [value]);

  return (
    <div className="mb-4">
      {/* Label and Value */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm font-semibold" style={{ color }}>
          {value}%
        </span>
      </div>

      {/* Progress Bar Background */}
      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
        {/* Progress Bar Fill */}
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${animatedValue}%`,
            backgroundColor: color
          }}
        />
      </div>
    </div>
  );
}
