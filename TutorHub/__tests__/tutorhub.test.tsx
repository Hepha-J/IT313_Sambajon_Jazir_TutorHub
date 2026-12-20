/// <reference types="jest" />
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { filterSessions } from '@/utils/filterSessions';
import { hasConflict } from '@/utils/conflict';
import { distanceM } from '@/utils/distance';
import { SessionCard } from '@/components/SessionCard';
import { MyBookingsScreen } from '@/screens/MyBookingsScreen';
import { TutorSession } from '@/types/tutoring';

const sampleSessions: TutorSession[] = [
  {
    id: 1,
    subject: 'Data Structures',
    tutor: 'Ada',
    category: 'Programming',
    day: 'Mon',
    start_time: '09:00',
    end_time: '10:30',
    room: 'ICT Lab 1',
    lat: 8.485,
    lng: 124.656,
    seats: 20,
    description: 'Linked lists and trees',
    color: '#1E1B4B',
  },
  {
    id: 2,
    subject: 'Calculus II',
    tutor: 'Grace',
    category: 'Math',
    day: 'Tue',
    start_time: '13:00',
    end_time: '14:00',
    room: 'Room 204',
    lat: 8.486,
    lng: 124.657,
    seats: 25,
    description: 'Integrals and series',
    color: '#0F766E',
  },
];

jest.mock('@/context/AuthContext', () => ({
  useAuth: () => ({
    user: { id: 'user-1', email: 'student@ustp.edu.ph' },
    loading: false,
    signOut: jest.fn(),
  }),
}));

jest.mock('@/hooks/useBookings', () => ({
  useBookings: () => ({
    bookings: [
      {
        id: 101,
        user_id: 'user-1',
        session_id: 1,
        student_id: '2023301234',
        topic: 'Trees and graphs',
        checked_in: false,
        created_at: '2026-12-20T00:00:00Z',
      },
    ],
    loading: false,
    error: null,
    refetch: jest.fn(),
    toggleCheckIn: jest.fn(),
    cancelBooking: jest.fn(),
  }),
}));

jest.mock('@/hooks/useSessions', () => ({
  useSessions: () => ({
    sessions: [
      {
        id: 1,
        subject: 'Data Structures',
        tutor: 'Ada',
        category: 'Programming',
        day: 'Mon',
        start_time: '09:00',
        end_time: '10:30',
        room: 'ICT Lab 1',
        lat: 8.485,
        lng: 124.656,
        seats: 20,
        description: 'Linked lists and trees',
        color: '#1E1B4B',
      },
    ],
    loading: false,
    error: null,
    refetch: jest.fn(),
  }),
}));

describe('filterSessions', () => {
  it('filters by category', () => {
    const result = filterSessions(sampleSessions, '', 'Math');
    expect(result).toHaveLength(1);
    expect(result[0].subject).toBe('Calculus II');
  });

  it('filters by search query across subject and tutor', () => {
    expect(filterSessions(sampleSessions, 'ada', 'All')).toHaveLength(1);
    expect(filterSessions(sampleSessions, 'data', 'All')[0].id).toBe(1);
  });
});

describe('hasConflict', () => {
  it('detects overlapping slots on the same day', () => {
    expect(
      hasConflict(
        { id: 1, day: 'Mon', start_time: '09:00', end_time: '10:30' },
        { id: 2, day: 'Mon', start_time: '10:00', end_time: '11:00' }
      )
    ).toBe(true);
  });

  it('allows touching times', () => {
    expect(
      hasConflict(
        { id: 1, day: 'Mon', start_time: '09:00', end_time: '10:00' },
        { id: 2, day: 'Mon', start_time: '10:00', end_time: '11:00' }
      )
    ).toBe(false);
  });

  it('ignores different days', () => {
    expect(
      hasConflict(
        { id: 1, day: 'Mon', start_time: '09:00', end_time: '10:00' },
        { id: 2, day: 'Wed', start_time: '09:00', end_time: '10:00' }
      )
    ).toBe(false);
  });
});

describe('distanceM', () => {
  it('returns 0 for identical coordinates', () => {
    expect(distanceM({ lat: 8.485, lng: 124.656 }, { lat: 8.485, lng: 124.656 })).toBe(0);
  });

  it('computes positive distance between two points', () => {
    const meters = distanceM({ lat: 8.485, lng: 124.656 }, { lat: 8.495, lng: 124.656 });
    expect(meters).toBeGreaterThan(1000);
    expect(meters).toBeLessThan(1200);
  });
});

describe('SessionCard', () => {
  it('renders session info and triggers onPress', async () => {
    const onPress = jest.fn();
    const { getByText } = await render(
      <SessionCard session={sampleSessions[0]} booked={false} onPress={onPress} />
    );
    expect(getByText('Data Structures')).toBeTruthy();
    fireEvent.press(getByText('Data Structures'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('shows Booked badge when booked is true', async () => {
    const { getByText } = await render(
      <SessionCard session={sampleSessions[0]} booked onPress={jest.fn()} />
    );
    expect(getByText('Booked')).toBeTruthy();
  });
});

describe('MyBookingsScreen (mocked)', () => {
  it('renders mocked bookings from hooks', async () => {
    const { getByText } = await render(<MyBookingsScreen />);
    expect(getByText('Data Structures')).toBeTruthy();
    expect(getByText('Student ID: 2023301234')).toBeTruthy();
  });
});
