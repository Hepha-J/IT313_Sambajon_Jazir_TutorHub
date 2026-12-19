import { supabase } from '@/services/supabase';

export type Booking = {
  id: number;
  user_id: string;
  session_id: number;
  student_id: string;
  topic: string;
  checked_in: boolean;
  created_at: string;
};

export async function getMyBookings(): Promise<Booking[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []) as Booking[];
}

export async function createBooking(input: {
  session_id: number;
  student_id: string;
  topic: string;
}): Promise<Booking> {
  const { data, error } = await supabase
    .from('bookings')
    .insert({
      session_id: input.session_id,
      student_id: input.student_id.trim(),
      topic: input.topic.trim(),
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as Booking;
}

export async function toggleCheckIn(bookingId: number, checkedIn: boolean): Promise<void> {
  const { error } = await supabase
    .from('bookings')
    .update({ checked_in: checkedIn })
    .eq('id', bookingId);

  if (error) throw new Error(error.message);
}

export async function cancelBooking(bookingId: number): Promise<void> {
  const { error } = await supabase.from('bookings').delete().eq('id', bookingId);

  if (error) throw new Error(error.message);
}
