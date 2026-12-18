import React, { useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Category } from '@/types/tutoring';
import { filterSessions } from '@/utils/filterSessions';
import { SessionCard } from '@/components/SessionCard';
import { RootStackParamList, TabParamList } from '@/navigation/types';
import { useSessions } from '@/hooks/useSessions';
import { useFilterStore } from '@/store/useFilterStore';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Sessions'>,
  NativeStackScreenProps<RootStackParamList>
>;

const CATEGORIES: (Category | 'All')[] = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

export function SessionsScreen({ navigation }: Props) {
  const query = useFilterStore((state) => state.query);
  const category = useFilterStore((state) => state.category);
  const setQuery = useFilterStore((state) => state.setQuery);
  const setCategory = useFilterStore((state) => state.setCategory);
  const clearFilters = useFilterStore((state) => state.clearFilters);

  const { sessions, loading, refetch } = useSessions();
  const [refreshing, setRefreshing] = useState(false);

  const filtered = filterSessions(sessions, query, category);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search subject or tutor"
          value={query}
          onChangeText={setQuery}
        />
        {(query.length > 0 || category !== 'All') && (
          <Pressable style={styles.clearBtn} onPress={clearFilters}>
            <Text style={styles.clearText}>Clear</Text>
          </Pressable>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsScroll}
        contentContainerStyle={styles.chipsRow}
      >
        {CATEGORIES.map((cat) => {
          const active = cat === category;
          return (
            <Pressable
              key={cat}
              onPress={() => setCategory(cat)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{cat}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <SessionCard
            session={item}
            booked={false}
            onPress={() => navigation.navigate('SessionDetails', { sessionId: item.id })}
          />
        )}
        ListHeaderComponent={
          <Text style={styles.countText}>
            {loading ? 'Loading sessions...' : `${filtered.length} sessions this week`}
          </Text>
        }
        ListEmptyComponent={
          !loading ? (
            <Text style={styles.emptyText}>No sessions match your search.</Text>
          ) : undefined
        }
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  clearBtn: {
    backgroundColor: '#E5E7EB',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  clearText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
  },
  chipsScroll: {
    maxHeight: 48,
    marginVertical: 10,
  },
  chipsRow: {
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  chipActive: {
    backgroundColor: '#1E1B4B',
    borderColor: '#1E1B4B',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  countText: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 10,
  },
  emptyText: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 40,
    fontSize: 15,
  },
  listContent: {
    paddingBottom: 24,
  },
});