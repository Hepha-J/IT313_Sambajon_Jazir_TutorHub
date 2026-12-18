import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { Category } from '@/types/tutoring';

type FilterState = {
  query: string;
  category: Category | 'All';
  setQuery: (query: string) => void;
  setCategory: (category: Category | 'All') => void;
  clearFilters: () => void;
};

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      query: '',
      category: 'All',
      setQuery: (query) => set({ query }),
      setCategory: (category) => set({ category }),
      clearFilters: () => set({ query: '', category: 'All' }),
    }),
    {
      name: 'tutorhub:filter:v1',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
