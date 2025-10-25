'use client';

import { useRouter } from 'next/navigation';
import { useEvents } from '../../contexts/EventContext';
import SkillProgressBar from '../../components/SkillProgressBar';
import { useState, use } from 'react';

export default function EventDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { getEventById, joinEvent, leaveEvent, toggleFavorite, isEventJoined, isEventFavorited } = useEvents();
  const [showFullDescription, setShowFullDescription] = useState(false);

  const resolvedParams = use(params);
  const eventId = parseInt(resolvedParams.id);
  const event = getEventById(eventId);

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Event Not Found</h1>
          <p className="text-gray-600 mb-4">The event you're looking for doesn't exist.</p>
          <button
            onClick={() => router.back()}
            className="px-6 py-2 bg-yellow-400 text-white rounded-lg font-semibold hover:bg-yellow-500"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const joined = isEventJoined(eventId);
  const favorited = isEventFavorited(eventId);

  const handleJoinToggle = () => {
    if (joined) {
      leaveEvent(eventId);
    } else {
      joinEvent(eventId);
    }
  };

  const skillsData = [
    { label: 'Technical', value: event.skillPoints.technical, color: '#3B82F6' },
    { label: 'Creativity', value: event.skillPoints.creativity, color: '#A855F7' },
    { label: 'Entrepreneurial Mindset', value: event.skillPoints.entrepreneurialMindset, color: '#10B981' },
    { label: 'Community Engagement', value: event.skillPoints.communityEngagement, color: '#F59E0B' },
    { label: 'Personal Growth', value: event.skillPoints.personalGrowth, color: '#EC4899' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="max-w-md mx-auto bg-white min-h-screen">
        {/* Hero Section */}
        <div className="relative h-64 bg-gradient-to-br from-yellow-400 via-orange-400 to-orange-500 overflow-hidden">
          {/* Header Buttons */}
          <div className="absolute top-6 left-0 right-0 px-6 flex items-center justify-between z-10">
            <button
              onClick={() => router.back()}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors"
            >
              <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex gap-3">
              <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors">
                <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>

              <button
                onClick={() => toggleFavorite(eventId)}
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors"
              >
                <svg
                  className={`w-5 h-5 transition-colors ${
                    favorited ? 'fill-yellow-400 text-yellow-400' : 'fill-none text-gray-900'
                  }`}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Hero Image Placeholder */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-24 h-24 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>

        {/* Content Card */}
        <div className="px-6 -mt-8 relative z-20">
          <div className="bg-white rounded-3xl shadow-xl p-6">
            {/* Category Tag */}
            {event.category && (
              <div className="mb-3">
                <span className="inline-block px-3 py-1 bg-orange-100 text-orange-600 text-sm font-medium rounded-full">
                  {event.category}
                </span>
              </div>
            )}

            {/* Event Title */}
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{event.title}</h1>

            {/* Location */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <span className="text-gray-700 font-medium">{event.location}</span>
            </div>

            {/* Date & Time */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-gray-700 font-medium">
                {new Date(event.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })} - {event.timeRange}
              </span>
            </div>

            {/* Participants */}
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full border-2 border-white flex items-center justify-center"
                    >
                      <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    </div>
                  ))}
                  <div className="w-8 h-8 bg-orange-500 rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-xs font-semibold text-white">+</span>
                  </div>
                </div>
                <span className="text-gray-900 font-semibold">{event.attendees.toLocaleString()}+</span>
              </div>
              <button className="text-orange-500 font-semibold text-sm hover:text-orange-600">
                View All / Invite
              </button>
            </div>

            {/* Skills Section */}
            <div className="mb-6 pb-6 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Skills You'll Earn</h3>
              {skillsData.map((skill) => (
                <SkillProgressBar
                  key={skill.label}
                  label={skill.label}
                  value={skill.value}
                  color={skill.color}
                />
              ))}
            </div>

            {/* About Event */}
            <div className="mb-6 pb-6 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-3">About Event</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {showFullDescription ? event.fullDescription : `${event.fullDescription.slice(0, 150)}...`}
                {event.fullDescription.length > 150 && (
                  <button
                    onClick={() => setShowFullDescription(!showFullDescription)}
                    className="text-orange-500 font-semibold ml-1 hover:text-orange-600"
                  >
                    {showFullDescription ? 'Show less' : 'Read more'}
                  </button>
                )}
              </p>
            </div>

            {/* Organizer */}
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Organizer</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {event.organizer.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{event.organizer.name}</h4>
                    <p className="text-sm text-gray-500">{event.organizer.team}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center hover:bg-orange-200 transition-colors">
                    <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </button>
                  <button className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center hover:bg-orange-200 transition-colors">
                    <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Action Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-30">
          <div className="max-w-md mx-auto">
            <button
              onClick={handleJoinToggle}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-colors ${
                joined
                  ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  : 'bg-orange-500 text-white hover:bg-orange-600'
              }`}
            >
              {joined ? 'Leave Event' : 'Join Event'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
