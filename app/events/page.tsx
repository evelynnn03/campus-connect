'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useEvents } from '../contexts/EventContext';
import BottomNav from '../components/BottomNav';

type FilterType = 'All' | 'Technical' | 'Creativity' | 'Entrepreneurial' | 'Community' | 'Personal Growth';

export default function EventsPage() {
  const router = useRouter();
  const { allEvents, joinEvent, leaveEvent, toggleFavorite, isEventJoined, isEventFavorited } = useEvents();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  // Filter events based on search and skill filter
  const filteredEvents = allEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());

    // Filter by skill type based on highest skill points
    if (activeFilter === 'All') {
      return matchesSearch;
    }

    const skillThreshold = 60; // Events must have at least 60 points in the skill
    let matchesSkill = false;

    switch (activeFilter) {
      case 'Technical':
        matchesSkill = event.skillPoints.technical >= skillThreshold;
        break;
      case 'Creativity':
        matchesSkill = event.skillPoints.creativity >= skillThreshold;
        break;
      case 'Entrepreneurial':
        matchesSkill = event.skillPoints.entrepreneurialMindset >= skillThreshold;
        break;
      case 'Community':
        matchesSkill = event.skillPoints.communityEngagement >= skillThreshold;
        break;
      case 'Personal Growth':
        matchesSkill = event.skillPoints.personalGrowth >= skillThreshold;
        break;
    }

    return matchesSearch && matchesSkill;
  });

  const filters: FilterType[] = ['All', 'Technical', 'Creativity', 'Entrepreneurial', 'Community', 'Personal Growth'];

  const handleJoinToggle = (eventId: number) => {
    if (isEventJoined(eventId)) {
      leaveEvent(eventId);
    } else {
      joinEvent(eventId);
    }
  };

  // Get top 2 skills for an event
  const getTopSkills = (skillPoints: any) => {
    const skills = [
      { name: 'Technical', value: skillPoints.technical, color: 'bg-blue-100 text-blue-700' },
      { name: 'Creativity', value: skillPoints.creativity, color: 'bg-purple-100 text-purple-700' },
      { name: 'Entrepreneurial', value: skillPoints.entrepreneurialMindset, color: 'bg-green-100 text-green-700' },
      { name: 'Community', value: skillPoints.communityEngagement, color: 'bg-orange-100 text-orange-700' },
      { name: 'Personal Growth', value: skillPoints.personalGrowth, color: 'bg-pink-100 text-pink-700' }
    ];

    return skills
      .sort((a, b) => b.value - a.value)
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-md mx-auto bg-white min-h-screen">
        {/* Header */}
        <div className="bg-white px-6 py-5 flex items-center justify-between border-b sticky top-0 z-10">
          <button className="text-gray-700 hover:text-gray-900">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-semibold text-gray-900">Events</h1>
          <div className="flex gap-2">
            <button className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
            <button className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white hover:bg-yellow-500 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-6 py-4 bg-white">
          <div className="relative">
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-10 py-3 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="px-6 pb-4 bg-white">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  activeFilter === filter
                    ? 'bg-yellow-400 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Events List */}
        <div className="px-6 py-2 space-y-4 pb-24">
          {filteredEvents.map((event) => {
            const joined = isEventJoined(event.id);
            const favorited = isEventFavorited(event.id);

            return (
              <div
                key={event.id}
                onClick={() => router.push(`/events/${event.id}`)}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex gap-4 p-4">
                  {/* Event Image */}
                  <div className="w-20 h-20 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>

                  {/* Event Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 text-base leading-tight">{event.title}</h3>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(event.id);
                        }}
                        className="flex-shrink-0 mt-0.5"
                      >
                        <svg
                          className={`w-5 h-5 transition-colors ${
                            favorited ? 'fill-yellow-400 text-yellow-400' : 'fill-none text-gray-300'
                          }`}
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </div>

                    {/* Attendees */}
                    <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      <span>{event.attendees} Joining</span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="truncate">{event.location}</span>
                    </div>

                    {/* Date */}
                    <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>
                        {new Date(event.date).toLocaleDateString('en-US', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </span>
                    </div>

                    {/* Top Skills Badges */}
                    <div className="flex gap-2 mb-3">
                      {getTopSkills(event.skillPoints).map((skill) => (
                        <span
                          key={skill.name}
                          className={`px-2 py-1 rounded-full text-xs font-medium ${skill.color}`}
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>

                    {/* Join Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleJoinToggle(event.id);
                      }}
                      className={`w-full py-2 rounded-lg text-sm font-semibold transition-colors ${
                        joined
                          ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          : 'bg-gradient-to-r from-orange-400 to-orange-500 text-white hover:from-orange-500 hover:to-orange-600'
                      }`}
                    >
                      {joined ? 'Leave' : 'Join'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
