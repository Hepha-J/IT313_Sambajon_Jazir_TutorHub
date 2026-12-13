// src/screens/MyBookingsScreen.tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function MyBookingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Your booked sessions will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  text: { color: '#6B7280', fontSize: 15 },
});