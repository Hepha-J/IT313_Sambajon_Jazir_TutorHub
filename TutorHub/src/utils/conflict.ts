export type TimeSlot = {
  id: number;
  day: string;
  start_time: string;
  end_time: string;
};

/**
 * Converts "HH:MM" (24-hour) to total minutes since midnight.
 */
function toMinutes(time: string): number {
  const [hours, minutes] = time.trim().split(':').map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return 0;
  return hours * 60 + minutes;
}

/**
 * Returns true if two sessions are on the same day and strictly overlap.
 * Touching times (e.g. 09:00-10:00 and 10:00-11:00) return false.
 */
export function hasConflict(a: TimeSlot, b: TimeSlot): boolean {
  if (a.id === b.id) return false;
  if (a.day.trim().toLowerCase() !== b.day.trim().toLowerCase()) return false;

  const startA = toMinutes(a.start_time);
  const endA = toMinutes(a.end_time);
  const startB = toMinutes(b.start_time);
  const endB = toMinutes(b.end_time);

  return startA < endB && startB < endA;
}

/**
 * Checks whether a candidate session conflicts with any booked session.
 */
export function findConflictingSession<T extends TimeSlot>(
  candidate: T,
  bookedSessions: T[]
): T | undefined {
  return bookedSessions.find((booked) => hasConflict(candidate, booked));
}
