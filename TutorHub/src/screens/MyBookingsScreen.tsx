import React, { useMemo } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import { hasConflict } from '@/utils/conflict';
import { StatusView } from '../components/StatusView';

export function MyBookingsScreen() {
  const { user, loading: authLoading } = useAuth();
  const { sessions } = useSessions();
  const {
    bookings,
    loading,
    error,
    refetch,
    toggleCheckIn,
    cancelBooking,
  } = useBookings();

  const sessionMap = useMemo(() => new Map(sessions.map((s) => [s.id, s])), [sessions]);

  const conflictIds = useMemo(() => {
    const ids = new Set<number>();
    const bookedSessions = bookings
      .map((b) => sessionMap.get(b.session_id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));

    for (let i = 0; i < bookedSessions.length; i++) {
      for (let j = i + 1; j < bookedSessions.length; j++) {
        if (hasConflict(bookedSessions[i], bookedSessions[j])) {
          ids.add(bookedSessions[i].id);
          ids.add(bookedSessions[j].id);
        }
      }
    }
    return ids;
  }, [bookings, sessionMap]);

  const handleToggleCheckIn = async (id: number, current: boolean) => {
    try {
      await toggleCheckIn({ id, checkedIn: !current });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not update check-in.';
      Alert.alert('Error', message);
    }
  };

  const handleCancel = (id: number, subject: string) => {
    Alert.alert('Cancel booking', `Remove your booking for ${subject}?`, [
      { text: 'Keep', style: 'cancel' },
      {
        text: 'Cancel booking',
        style: 'destructive',
        onPress: async () => {
          try {
            await cancelBooking(id);
          } catch (err) {
            const message = err instanceof Error ? err.message : 'Could not cancel booking.';
            Alert.alert('Error', message);
          }
        },
      },
    ]);
  };

  if (authLoading || loading) {
    return <StatusView mode="loading" message="Loading your bookings..." />;
  }

  if (!user) {
    return (
      <StatusView
        mode="empty"
        message="Sign in on the Profile tab to view and manage your bookings."
      />
    );
  }

  if (error && bookings.length === 0) {
    return (
      <StatusView
        mode="error"
        message={error}
        onRetry={() => {
          void refetch();
        }}
      />
    );
  }

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={bookings.length === 0 ? styles.emptyContainer : styles.content}
      data={bookings}
      keyExtractor={(item) => String(item.id)}
      refreshControl={
        <RefreshControl
          refreshing={loading}
          onRefresh={() => {
            void refetch();
          }}
        />
      }
      ListEmptyComponent={
        <StatusView mode="empty" message="You have no bookings yet. Browse Sessions to book one." />
      }
      renderItem={({ item }) => {
        const session = sessionMap.get(item.session_id);
        const subject = session?.subject ?? `Session #${item.session_id}`;
        const isConflict = session ? conflictIds.has(session.id) : false;

        return (
          <View style={styles.card}>
            <View style={styles.headerRow}>
              <Text style={styles.subject}>{subject}</Text>
              <View style={styles.badgesRow}>
                {isConflict && (
                  <View style={[styles.badge, styles.conflictBadge]}>
                    <Text style={[styles.badgeText, styles.conflictText]}>Conflict</Text>
                  </View>
                )}
                <View style={[styles.badge, item.checked_in ? styles.checkedInBadge : styles.pendingBadge]}>
                  <Text style={[styles.badgeText, item.checked_in ? styles.checkedInText : styles.pendingText]}>
                    {item.checked_in ? 'Checked In' : 'Booked'}
                  </Text>
                </View>
              </View>
            </View>

            {session && (
              <Text style={styles.meta}>
                {session.day} · {session.start_time}–{session.end_time} · {session.room}
              </Text>
            )}
            <Text style={styles.meta}>Student ID: {item.student_id}</Text>
            <Text style={styles.topic}>Topic: {item.topic}</Text>

            <View style={styles.actions}>
              <Pressable
                style={styles.checkInBtn}
                onPress={() => handleToggleCheckIn(item.id, item.checked_in)}
              >
                <Text style={styles.checkInText}>
                  {item.checked_in ? 'Undo Check-In' : 'Check In'}
                </Text>
              </Pressable>

              <Pressable
                style={styles.cancelBtn}
                onPress={() => handleCancel(item.id, subject)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
            </View>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: '#F3F4F6' },
  content: { padding: 16, gap: 12 },
  emptyContainer: { flexGrow: 1, justifyContent: 'center', padding: 16 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  subject: { fontSize: 17, fontWeight: '700', color: '#111827', flex: 1, marginRight: 8 },
  badgesRow: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  conflictBadge: { backgroundColor: '#FEF3C7' },
  conflictText: { color: '#92400E' },
  checkedInBadge: { backgroundColor: '#DCFCE7' },
  pendingBadge: { backgroundColor: '#EEF2FF' },
  badgeText: { fontSize: 12, fontWeight: '700' },
  checkedInText: { color: '#166534' },
  pendingText: { color: '#1E1B4B' },
  meta: { fontSize: 13, color: '#6B7280', marginBottom: 4 },
  topic: { fontSize: 14, color: '#1F2937', marginTop: 4, marginBottom: 12 },
  actions: { flexDirection: 'row', gap: 10 },
  checkInBtn: {
    flex: 1,
    backgroundColor: '#1E1B4B',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  checkInText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  cancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelText: { color: '#B91C1C', fontWeight: '700', fontSize: 14 },
});
