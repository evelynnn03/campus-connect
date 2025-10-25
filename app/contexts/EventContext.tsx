'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface SkillPoints {
  technical: number;
  creativity: number;
  entrepreneurialMindset: number;
  communityEngagement: number;
  personalGrowth: number;
}

export interface Event {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  date: string; // Format: YYYY-MM-DD
  time: string;
  timeRange: string;
  location: string;
  attendees: number;
  image: string;
  category?: string;
  organizer: {
    name: string;
    team: string;
  };
  skillPoints: SkillPoints;
}

export interface YearlySkills {
  technical: number;
  creativity: number;
  entrepreneurialMindset: number;
  communityEngagement: number;
  personalGrowth: number;
}

interface EventContextType {
  allEvents: Event[];
  joinedEvents: Event[];
  favoriteEvents: number[];
  joinEvent: (eventId: number) => void;
  leaveEvent: (eventId: number) => void;
  toggleFavorite: (eventId: number) => void;
  isEventJoined: (eventId: number) => boolean;
  isEventFavorited: (eventId: number) => boolean;
  getEventsByDate: (date: string) => Event[];
  getEventById: (eventId: number) => Event | undefined;
  getYearlySkills: () => { year1: YearlySkills; year2: YearlySkills; year3: YearlySkills };
}

const EventContext = createContext<EventContextType | undefined>(undefined);

// Sample events data
const sampleEvents: Event[] = [
  {
    id: 1,
    title: 'Halloween Costume Party',
    description: 'Join us for a spooky evening celebration',
    fullDescription: 'Join us for a magical Halloween costume party filled with festive cheer, delicious food, and great company. This special evening will feature a costume contest, live music, and exciting activities. Connect with fellow students and faculty in a warm, welcoming atmosphere as we celebrate the Halloween season together. Don\'t miss this wonderful opportunity to make lasting memories!',
    date: '2025-10-31',
    time: '18:00',
    timeRange: '6:00 PM - 10:00 PM',
    location: 'Multipurpose Hall',
    attendees: 162,
    image: '/events/christmas.jpg',
    category: 'Social',
    organizer: {
      name: 'Campus Events Committee',
      team: 'Student Life'
    },
    skillPoints: {
      technical: 10,
      creativity: 25,
      entrepreneurialMindset: 15,
      communityEngagement: 85,
      personalGrowth: 60
    }
  },
  {
    id: 2,
    title: 'Fall Networking Mixer',
    description: 'Network with peers and build connections',
    fullDescription: 'Start the fall semester with purpose and momentum! This intensive workshop will help you set meaningful goals, develop actionable plans, and connect with like-minded students. Learn from successful alumni, participate in interactive workshops, and build valuable connections that will propel you forward. Perfect for those looking to make the most of their semester!',
    date: '2025-10-15',
    time: '14:00',
    timeRange: '2:00 PM - 6:00 PM',
    location: 'Multipurpose Hall',
    attendees: 47,
    image: '/events/jumpstart.jpg',
    category: 'Networking',
    organizer: {
      name: 'Career Development Center',
      team: 'Professional Development'
    },
    skillPoints: {
      technical: 30,
      creativity: 45,
      entrepreneurialMindset: 90,
      communityEngagement: 70,
      personalGrowth: 80
    }
  },
  {
    id: 3,
    title: 'Orientation Dinner',
    description: 'Welcome new students to campus',
    fullDescription: 'Welcome to campus! Join us for an exciting orientation dinner where you\'ll meet new friends, connect with faculty, and learn about campus life. Enjoy a delicious meal while discovering student organizations, support services, and opportunities available to you. This is your chance to start building your campus community from day one!',
    date: '2025-10-08',
    time: '19:00',
    timeRange: '7:00 PM - 9:30 PM',
    location: 'Multipurpose Hall',
    attendees: 89,
    image: '/events/orientation.jpg',
    category: 'Academic',
    organizer: {
      name: 'Student Affairs Office',
      team: 'New Student Programs'
    },
    skillPoints: {
      technical: 5,
      creativity: 20,
      entrepreneurialMindset: 10,
      communityEngagement: 95,
      personalGrowth: 75
    }
  },
  {
    id: 4,
    title: 'Computer Science Seminar',
    description: 'Guest lecture on AI and Machine Learning',
    fullDescription: 'Don\'t miss this exclusive seminar featuring leading experts in AI and Machine Learning! Discover the latest trends, breakthrough technologies, and real-world applications that are shaping the future. Perfect for CS students and anyone interested in understanding how AI is transforming industries. Includes Q&A session and networking opportunities with industry professionals.',
    date: '2025-10-13',
    time: '10:00',
    timeRange: '10:00 AM - 11:30 AM',
    location: 'Lecture Hall A',
    attendees: 120,
    image: '/events/seminar.jpg',
    category: 'Academic',
    organizer: {
      name: 'Dr. Sarah Chen',
      team: 'Computer Science Department'
    },
    skillPoints: {
      technical: 95,
      creativity: 60,
      entrepreneurialMindset: 40,
      communityEngagement: 30,
      personalGrowth: 55
    }
  },
  {
    id: 5,
    title: 'Campus Career Fair',
    description: 'Meet with recruiters from top tech companies',
    fullDescription: 'Explore exciting career opportunities at our annual Campus Career Fair! Connect face-to-face with recruiters from leading tech companies including Google, Microsoft, Amazon, and many innovative startups. Bring your resume, practice your elevator pitch, and prepare to make meaningful connections. Whether you\'re looking for internships, full-time positions, or just exploring options, this event is your gateway to success!',
    date: '2025-10-20',
    time: '14:00',
    timeRange: '2:00 PM - 5:00 PM',
    location: 'Main Campus Grounds',
    attendees: 250,
    image: '/events/career.jpg',
    category: 'Career',
    organizer: {
      name: 'Career Services',
      team: 'Career Development'
    },
    skillPoints: {
      technical: 50,
      creativity: 35,
      entrepreneurialMindset: 85,
      communityEngagement: 60,
      personalGrowth: 90
    }
  },
  {
    id: 6,
    title: 'Student Council Meeting',
    description: 'Monthly meeting to discuss campus initiatives',
    fullDescription: 'Make your voice heard at our monthly Student Council meeting! This is your opportunity to discuss important campus issues, propose new initiatives, and help shape the future of student life. We\'ll be covering budget allocations, upcoming events, and student concerns. All students are welcome to attend and participate in creating positive change on campus.',
    date: '2025-10-25',
    time: '18:00',
    timeRange: '6:00 PM - 7:30 PM',
    location: 'Student Center Room 201',
    attendees: 35,
    image: '/events/council.jpg',
    category: 'Governance',
    organizer: {
      name: 'Student Council',
      team: 'Student Government'
    },
    skillPoints: {
      technical: 15,
      creativity: 40,
      entrepreneurialMindset: 70,
      communityEngagement: 90,
      personalGrowth: 85
    }
  },
  {
    id: 7,
    title: 'Design Thinking Workshop',
    description: 'Learn creative problem-solving techniques',
    fullDescription: 'Unlock your creative potential in this hands-on Design Thinking Workshop! Learn proven methodologies used by top innovators to tackle complex problems. Through interactive exercises, brainstorming sessions, and prototyping activities, you\'ll discover how to approach challenges with fresh perspectives. Perfect for students from all disciplines looking to enhance their creative thinking and innovation skills.',
    date: '2025-10-10',
    time: '13:00',
    timeRange: '1:00 PM - 5:00 PM',
    location: 'Innovation Lab',
    attendees: 65,
    image: '/events/design.jpg',
    category: 'Workshop',
    organizer: {
      name: 'Innovation Center',
      team: 'Creative Services'
    },
    skillPoints: {
      technical: 20,
      creativity: 95,
      entrepreneurialMindset: 80,
      communityEngagement: 45,
      personalGrowth: 70
    }
  },
  {
    id: 8,
    title: 'Campus Art Exhibition',
    description: 'Showcase your artistic talents and creativity',
    fullDescription: 'Celebrate creativity at our annual Campus Art Exhibition! This event showcases incredible artwork from talented students across all majors. From paintings and sculptures to digital art and photography, experience the diverse creative expression of our campus community. Whether you\'re an artist or art enthusiast, this is a wonderful opportunity to appreciate creativity, network with fellow artists, and gain inspiration.',
    date: '2025-10-18',
    time: '17:00',
    timeRange: '5:00 PM - 8:00 PM',
    location: 'Campus Art Gallery',
    attendees: 142,
    image: '/events/art.jpg',
    category: 'Arts',
    organizer: {
      name: 'Arts & Culture Club',
      team: 'Student Organizations'
    },
    skillPoints: {
      technical: 10,
      creativity: 90,
      entrepreneurialMindset: 25,
      communityEngagement: 75,
      personalGrowth: 65
    }
  },
  {
    id: 9,
    title: 'Video Production Masterclass',
    description: 'Master the art of storytelling through video',
    fullDescription: 'Join our Video Production Masterclass and learn the art of visual storytelling! This comprehensive workshop covers everything from scriptwriting and storyboarding to filming techniques and video editing. Led by industry professionals, you\'ll get hands-on experience with professional equipment and software. Create compelling video content and develop skills highly valued in today\'s digital world. All skill levels welcome!',
    date: '2025-10-22',
    time: '10:00',
    timeRange: '10:00 AM - 4:00 PM',
    location: 'Media Production Studio',
    attendees: 58,
    image: '/events/video.jpg',
    category: 'Workshop',
    organizer: {
      name: 'Media Arts Department',
      team: 'Creative Media'
    },
    skillPoints: {
      technical: 70,
      creativity: 85,
      entrepreneurialMindset: 50,
      communityEngagement: 40,
      personalGrowth: 75
    }
  }
];

export function EventProvider({ children }: { children: ReactNode }) {
  const [allEvents] = useState<Event[]>(sampleEvents);
  const [joinedEvents, setJoinedEvents] = useState<Event[]>([]);
  const [favoriteEvents, setFavoriteEvents] = useState<number[]>([]);

  const joinEvent = (eventId: number) => {
    const event = allEvents.find(e => e.id === eventId);
    if (event && !joinedEvents.find(e => e.id === eventId)) {
      setJoinedEvents([...joinedEvents, event]);
    }
  };

  const leaveEvent = (eventId: number) => {
    setJoinedEvents(joinedEvents.filter(e => e.id !== eventId));
  };

  const toggleFavorite = (eventId: number) => {
    if (favoriteEvents.includes(eventId)) {
      setFavoriteEvents(favoriteEvents.filter(id => id !== eventId));
    } else {
      setFavoriteEvents([...favoriteEvents, eventId]);
    }
  };

  const isEventJoined = (eventId: number) => {
    return joinedEvents.some(e => e.id === eventId);
  };

  const isEventFavorited = (eventId: number) => {
    return favoriteEvents.includes(eventId);
  };

  const getEventsByDate = (date: string) => {
    return joinedEvents.filter(e => e.date === date);
  };

  const getEventById = (eventId: number) => {
    return allEvents.find(e => e.id === eventId);
  };

  const getYearlySkills = () => {
    // Initialize with zeros
    const emptySkills: YearlySkills = {
      technical: 0,
      creativity: 0,
      entrepreneurialMindset: 0,
      communityEngagement: 0,
      personalGrowth: 0
    };

    // Group joined events into years based on join order
    const year1Events = joinedEvents.slice(0, 3); // First 3 events
    const year2Events = joinedEvents.slice(3, 6); // Events 4-6
    const year3Events = joinedEvents.slice(6);    // Events 7+

    const calculateAverageSkills = (events: Event[]): YearlySkills => {
      if (events.length === 0) return { ...emptySkills };

      const totals = events.reduce((acc, event) => ({
        technical: acc.technical + event.skillPoints.technical,
        creativity: acc.creativity + event.skillPoints.creativity,
        entrepreneurialMindset: acc.entrepreneurialMindset + event.skillPoints.entrepreneurialMindset,
        communityEngagement: acc.communityEngagement + event.skillPoints.communityEngagement,
        personalGrowth: acc.personalGrowth + event.skillPoints.personalGrowth
      }), { ...emptySkills });

      return {
        technical: Math.round(totals.technical / events.length),
        creativity: Math.round(totals.creativity / events.length),
        entrepreneurialMindset: Math.round(totals.entrepreneurialMindset / events.length),
        communityEngagement: Math.round(totals.communityEngagement / events.length),
        personalGrowth: Math.round(totals.personalGrowth / events.length)
      };
    };

    return {
      year1: calculateAverageSkills(year1Events),
      year2: calculateAverageSkills(year2Events),
      year3: calculateAverageSkills(year3Events)
    };
  };

  return (
    <EventContext.Provider
      value={{
        allEvents,
        joinedEvents,
        favoriteEvents,
        joinEvent,
        leaveEvent,
        toggleFavorite,
        isEventJoined,
        isEventFavorited,
        getEventsByDate,
        getEventById,
        getYearlySkills
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventContext);
  if (context === undefined) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
}
