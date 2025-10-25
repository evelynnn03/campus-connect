'use client';

import { useState } from 'react';
import { useEvents } from '../contexts/EventContext';
import BottomNav from '../components/BottomNav';

export default function TasksPage() {
  const [selectedDate, setSelectedDate] = useState<number>(25);
  const { getEventsByDate } = useEvents();

  // Generate calendar days for October 2025
  const daysOfWeek = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  // October 2025 starts on Wednesday (index 2), so we need 2 empty slots
  const emptyDays = Array(2).fill(null);

  // Get events for selected date
  const selectedDateStr = `2025-10-${selectedDate.toString().padStart(2, '0')}`;
  const eventsForSelectedDate = getEventsByDate(selectedDateStr);

  // Check if a date has events
  const dateHasEvents = (day: number) => {
    const dateStr = `2025-10-${day.toString().padStart(2, '0')}`;
    return getEventsByDate(dateStr).length > 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20">
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl">
        {/* Header */}
        <div className="bg-white px-6 py-5 flex items-center border-b">
          <button className="mr-4 text-gray-700 hover:text-gray-900">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-semibold text-gray-900">Tasks</h1>
        </div>

        {/* Calendar Section */}
        <div className="px-6 py-6 bg-white">
          <h2 className="text-center text-gray-700 font-medium mb-4">October 2025</h2>

          {/* Days of Week */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {daysOfWeek.map((day, index) => (
              <div key={index} className="text-center text-xs font-medium text-gray-500">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-2">
            {/* Empty cells for days before month starts */}
            {emptyDays.map((_, index) => (
              <div key={`empty-${index}`} className="aspect-square" />
            ))}

            {/* Actual days */}
            {daysInMonth.map((day) => {
              const hasEvents = dateHasEvents(day);
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(day)}
                  className={`aspect-square flex flex-col items-center justify-center text-sm rounded-lg transition-all relative
                    ${selectedDate === day
                      ? 'bg-yellow-400 text-white font-semibold shadow-md scale-105'
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                    ${day === 13 && selectedDate !== day ? 'font-medium' : ''}
                  `}
                >
                  {day}
                  {hasEvents && (
                    <div className="flex gap-0.5 mt-0.5">
                      {Array.from({ length: Math.min(getEventsByDate(`2025-10-${day.toString().padStart(2, '0')}`).length, 3) }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-1 h-1 rounded-full ${
                            selectedDate === day ? 'bg-white' : 'bg-yellow-400'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Events Section */}
        <div className="px-6 py-4 pb-24">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {eventsForSelectedDate.length > 0 ? `Events on ${selectedDate}th Oct 2025` : `No events on ${selectedDate}th Oct 2025`}
            </h3>
          </div>

          {/* Events List */}
          {eventsForSelectedDate.length > 0 ? (
            <div className="space-y-4">
              {eventsForSelectedDate.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    {/* Time */}
                    <div className="flex flex-col items-center justify-center min-w-[60px]">
                      <span className="text-lg font-semibold text-gray-900">{event.time}</span>
                    </div>

                    {/* Event Details */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-semibold text-gray-900 text-base">{event.title}</h4>
                        <span className="px-3 py-1 rounded-full text-xs font-medium text-white bg-green-500">
                          Joined
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{event.timeRange}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-gray-500 text-sm">No events joined for this day</p>
              <p className="text-gray-400 text-xs mt-1">Join events from the Events page to see them here</p>
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
