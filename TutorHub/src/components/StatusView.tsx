import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  mode: 'loading' | 'error' | 'empty';
  message?: string;
  onRetry?: () => void;
};

export function StatusView({ mode, message, onRetry }: Props) {
  if (mode === 'loading') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1E1B4B" />
        <Text style={styles.text}>{message ?? 'Loading sessions...'}</Text>
      </View>
    );
  }

  if (mode === 'error') {
    return (
      <View style={styles.center}>
        <Text style={styles.errorTitle}>Could not load sessions</Text>
        <Text style={styles.text}>{message ?? 'Check your connection and try again.'}</Text>
        {onRetry && (
          <Pressable style={styles.retryBtn} onPress={onRetry}>
            <Text style={styles.retryText}>Retry</Text>
          </Pressable>
        )}
      </View>
    );
  }

  return (
    <View style={styles.center}>
      <Text style={styles.text}>{message ?? 'No sessions match your search.'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { paddingVertical: 40, alignItems: 'center', paddingHorizontal: 20 },
  text: { color: '#6B7280', fontSize: 15, marginTop: 10, textAlign: 'center' },
  errorTitle: { color: '#111827', fontSize: 16, fontWeight: '700' },
  retryBtn: {
    marginTop: 14,
    backgroundColor: '#1E1B4B',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
  },
  retryText: { color: '#FFFFFF', fontWeight: '700' },
});
