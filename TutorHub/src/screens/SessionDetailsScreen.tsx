import React, { useLayoutEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SESSIONS } from '../data/sessions';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

export function SessionDetailsScreen({ route, navigation }: Props) {
  const session = SESSIONS.find((s) => s.id === route.params.sessionId);

  useLayoutEffect(() => {
    if (session) {
      navigation.setOptions({ title: session.subject });
    }
  }, [navigation, session]);

  if (!session) {
    return (
      <View style={styles.center}>
        <Text>Session not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={[styles.banner, { backgroundColor: session.color }]}>
        <Text style={styles.bannerLetter}>{session.subject.charAt(0).toUpperCase()}</Text>
      </View>

      <Text style={styles.title}>{session.subject}</Text>
      <Text style={styles.sub}>
        {session.category} · {session.seats} seats
      </Text>
      <Text style={styles.description}>{session.description}</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Tutor</Text>
        <Text style={styles.infoValue}>{session.tutor}</Text>

        <Text style={styles.infoLabel}>When</Text>
        <Text style={styles.infoValue}>
          {session.day}, {session.start_time} – {session.end_time}
        </Text>

        <Text style={styles.infoLabel}>Where</Text>
        <Text style={styles.infoValue}>{session.room}</Text>
      </View>

      <Pressable
        style={styles.bookBtn}
        onPress={() => navigation.navigate('BookSession', { sessionId: session.id })}
      >
        <Text style={styles.bookBtnText}>Book this session</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: { padding: 16, backgroundColor: '#F3F4F6', flexGrow: 1 },
  banner: {
    height: 110,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  bannerLetter: { color: '#FFFFFF', fontSize: 42, fontWeight: '800' },
  title: { fontSize: 22, fontWeight: '800', color: '#111827' },
  sub: { fontSize: 13, color: '#6B7280', marginTop: 2, marginBottom: 12 },
  description: { fontSize: 15, color: '#374151', lineHeight: 22, marginBottom: 16 },
  infoBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    gap: 4,
  },
  infoLabel: { fontSize: 12, color: '#6B7280', marginTop: 6 },
  infoValue: { fontSize: 15, fontWeight: '600', color: '#111827' },
  bookBtn: {
    backgroundColor: '#1E1B4B',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  bookBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});