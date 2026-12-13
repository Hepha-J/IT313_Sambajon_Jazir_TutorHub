import React, { useLayoutEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SESSIONS } from '../data/sessions';
import { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;

export function BookSessionScreen({ route, navigation }: Props) {
  const session = SESSIONS.find((s) => s.id === route.params.sessionId);

  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<{ studentId?: string; topic?: string }>({});

  useLayoutEffect(() => {
    if (session) {
      navigation.setOptions({ title: `Book ${session.subject}` });
    }
  }, [navigation, session]);

  const handleSubmit = () => {
    const nextErrors: { studentId?: string; topic?: string } = {};

    if (!/^\d{10}$/.test(studentId.trim())) {
      nextErrors.studentId = 'A student ID has 10 digits.';
    }
    if (topic.trim().length < 5) {
      nextErrors.topic = 'Describe the topic in at least 5 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    Alert.alert('Booked', `Session booked for ${session?.subject ?? 'tutoring'}.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <FormField
          label="Student ID"
          value={studentId}
          onChangeText={setStudentId}
          placeholder="2023301234"
          keyboardType="number-pad"
          maxLength={10}
          error={errors.studentId}
        />

        <FormField
          label="What do you need help with?"
          value={topic}
          onChangeText={setTopic}
          placeholder="e.g., Linked list pointer deletion"
          multiline
          numberOfLines={3}
          style={styles.textArea}
          error={errors.topic}
        />

        <Pressable style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitText}>Confirm booking</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#F3F4F6' },
  container: { padding: 16, flexGrow: 1 },
  textArea: { minHeight: 84, textAlignVertical: 'top' },
  submitBtn: {
    backgroundColor: '#1E1B4B',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  submitText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});