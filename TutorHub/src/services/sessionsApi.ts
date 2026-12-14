import { SESSIONS } from '@/data/sessions';
import { TutorSession } from '@/types/tutoring';

export async function getSessions(): Promise<TutorSession[]> {
  return SESSIONS;
}