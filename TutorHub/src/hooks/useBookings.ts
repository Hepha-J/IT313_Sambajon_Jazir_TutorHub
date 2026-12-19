import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  cancelBooking,
  createBooking,
  getMyBookings,
  toggleCheckIn,
} from '@/services/bookingsApi';

export const BOOKINGS_QUERY_KEY = ['bookings'] as const;

export function useBookings() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: BOOKINGS_QUERY_KEY,
    queryFn: getMyBookings,
  });

  const bookMutation = useMutation({
    mutationFn: createBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEY });
    },
  });

  const checkInMutation = useMutation({
    mutationFn: ({ id, checkedIn }: { id: number; checkedIn: boolean }) =>
      toggleCheckIn(id, checkedIn),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEY });
    },
  });

  const cancelMutation = useMutation({
    mutationFn: cancelBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEY });
    },
  });

  return {
    bookings: query.data ?? [],
    loading: query.isLoading,
    error: query.error ? query.error.message : null,
    refetch: query.refetch,
    bookSession: bookMutation.mutateAsync,
    isBooking: bookMutation.isPending,
    toggleCheckIn: checkInMutation.mutateAsync,
    cancelBooking: cancelMutation.mutateAsync,
  };
}
