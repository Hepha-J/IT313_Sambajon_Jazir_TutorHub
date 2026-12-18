import { useQuery } from '@tanstack/react-query';
import { getSessions } from '@/services/sessionsApi';

export const SESSIONS_QUERY_KEY = ['sessions'] as const;

export function useSessions() {
  const query = useQuery({
    queryKey: SESSIONS_QUERY_KEY,
    queryFn: getSessions,
    staleTime: 60_000,
  });

  return {
    sessions: query.data ?? [],
    loading: query.isLoading,
    error: query.error ? query.error.message : null,
    refetch: query.refetch,
  };
}
