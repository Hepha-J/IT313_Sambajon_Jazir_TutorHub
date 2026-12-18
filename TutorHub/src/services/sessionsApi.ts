import { supabase } from '@/services/supabase';
import { TutorSession } from '@/types/tutoring';

export async function getSessions(): Promise<TutorSession[]> {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as TutorSession[];
}
