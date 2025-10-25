'use client';

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import { useEvents } from '../contexts/EventContext';

interface SkillData {
  skill: string;
  year1: number;
  year2: number;
  year3: number;
}

export default function SkillsRadarChart() {
  const { getYearlySkills } = useEvents();
  const yearlySkills = getYearlySkills();

  // Transform the skills data for the radar chart
  const skillsData: SkillData[] = [
    {
      skill: 'Technical',
      year1: yearlySkills.year1.technical,
      year2: yearlySkills.year2.technical,
      year3: yearlySkills.year3.technical
    },
    {
      skill: 'Creativity',
      year1: yearlySkills.year1.creativity,
      year2: yearlySkills.year2.creativity,
      year3: yearlySkills.year3.creativity
    },
    {
      skill: 'Entrepreneurial\n Mindset',
      year1: yearlySkills.year1.entrepreneurialMindset,
      year2: yearlySkills.year2.entrepreneurialMindset,
      year3: yearlySkills.year3.entrepreneurialMindset
    },
    {
      skill: 'Community\nEngagement',
      year1: yearlySkills.year1.communityEngagement,
      year2: yearlySkills.year2.communityEngagement,
      year3: yearlySkills.year3.communityEngagement
    },
    {
      skill: 'Personal Growth\n& Wellbeing',
      year1: yearlySkills.year1.personalGrowth,
      year2: yearlySkills.year2.personalGrowth,
      year3: yearlySkills.year3.personalGrowth
    }
  ];

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={skillsData}>
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis
            dataKey="skill"
            tick={{ fill: '#6b7280', fontSize: 11, textAnchor: 'middle' }}
            dy={4}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: '#9ca3af', fontSize: 10 }}
            axisLine={false}
          />
          <Radar
            name="Year 1"
            dataKey="year1"
            stroke="#EAB308"
            fill="#EAB308"
            fillOpacity={0.25}
            strokeWidth={2}
          />
          <Radar
            name="Year 2"
            dataKey="year2"
            stroke="#EC4899"
            fill="#EC4899"
            fillOpacity={0.25}
            strokeWidth={2}
          />
          <Radar
            name="Year 3"
            dataKey="year3"
            stroke="#A855F7"
            fill="#A855F7"
            fillOpacity={0.25}
            strokeWidth={2}
          />
          <Legend
            iconType="circle"
            wrapperStyle={{
              paddingTop: '20px',
              fontSize: '12px'
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
