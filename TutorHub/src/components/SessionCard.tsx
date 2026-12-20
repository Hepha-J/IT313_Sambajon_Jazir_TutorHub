import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { TutorSession } from '../types/tutoring';

type Props = {
  session: TutorSession;
  booked: boolean;
  onPress: () => void;
};

export const SessionCard = React.memo(function SessionCard({
  session,
  booked,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.avatar, { backgroundColor: session.color }]}>
        <Text style={styles.avatarText}>{session.subject.charAt(0).toUpperCase()}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.subject} numberOfLines={1}>
            {session.subject}
          </Text>
          {booked && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Booked</Text>
            </View>
          )}
        </View>

        <Text style={styles.meta}>
          {session.category} · {session.day} {session.start_time}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {session.description}
        </Text>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  pressed: {
    opacity: 0.75,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  subject: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    flexShrink: 1,
  },
  badge: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  badgeText: {
    color: '#111827',
    fontSize: 11,
    fontWeight: '700',
  },
  meta: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: '#374151',
    lineHeight: 18,
  },
});
