import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/services/supabase';
import { FormField } from '@/components/FormField';

export function ProfileScreen() {
  const { user, loading, signOut } = useAuth();

  const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleAuth = async () => {
    const cleanEmail = email.trim();
    if (!cleanEmail || password.length < 6) {
      Alert.alert('Invalid input', 'Enter a valid email and a password of at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'signIn') {
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
        });
        if (error) throw error;
        Alert.alert(
          'Account created',
          'If email confirmation is enabled in Supabase, check your inbox before signing in.'
        );
      }
      setPassword('');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Authentication failed.';
      Alert.alert('Error', message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1E1B4B" />
      </View>
    );
  }

  if (user) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.label}>Signed in as</Text>
          <Text style={styles.email}>{user.email}</Text>
          <Pressable style={styles.signOutBtn} onPress={signOut}>
            <Text style={styles.signOutText}>Sign Out</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.title}>{mode === 'signIn' ? 'Sign In' : 'Create Account'}</Text>
          <Text style={styles.subtitle}>
            Sign in to book tutoring sessions and manage your bookings.
          </Text>

          <FormField
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <FormField
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="At least 6 characters"
            secureTextEntry
          />

          <Pressable
            style={[styles.primaryBtn, submitting && styles.btnDisabled]}
            onPress={handleAuth}
            disabled={submitting}
          >
            <Text style={styles.primaryText}>
              {submitting ? 'Please wait...' : mode === 'signIn' ? 'Sign In' : 'Sign Up'}
            </Text>
          </Pressable>

          <Pressable
            style={styles.switchBtn}
            onPress={() => setMode(mode === 'signIn' ? 'signUp' : 'signIn')}
          >
            <Text style={styles.switchText}>
              {mode === 'signIn'
                ? "Don't have an account? Sign Up"
                : 'Already have an account? Sign In'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#F3F4F6' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F3F4F6' },
  container: { flexGrow: 1, padding: 16, justifyContent: 'center', backgroundColor: '#F3F4F6' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  title: { fontSize: 22, fontWeight: '700', color: '#111827', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#6B7280', marginBottom: 16 },
  label: { fontSize: 13, color: '#6B7280', marginBottom: 4 },
  email: { fontSize: 17, fontWeight: '600', color: '#111827', marginBottom: 20 },
  primaryBtn: {
    backgroundColor: '#1E1B4B',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  btnDisabled: { opacity: 0.6 },
  primaryText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  switchBtn: { marginTop: 14, alignItems: 'center' },
  switchText: { color: '#1E1B4B', fontSize: 14, fontWeight: '600' },
  signOutBtn: {
    backgroundColor: '#FEE2E2',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  signOutText: { color: '#B91C1C', fontSize: 15, fontWeight: '700' },
});
