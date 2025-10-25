import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { calculateBMIMetric, getBMICategory } from '../utils/calculations';

const STORAGE_KEY = '@bodymetrics_bmi_history';
const MAX_FREE_ENTRIES = 10;

export const useBMIStore = create((set, get) => ({
  // BMI history
  entries: [],
  isLoading: false,

  // Current calculation
  currentEntry: null,

  // Actions
  addEntry: async (entryData, isPremium = false) => {
    const newEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...entryData,
    };

    let entries = [...get().entries, newEntry];

    // Limit free users to MAX_FREE_ENTRIES
    if (!isPremium && entries.length > MAX_FREE_ENTRIES) {
      entries = entries.slice(-MAX_FREE_ENTRIES);
    }

    // Sort by timestamp descending
    entries.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    set({ entries, currentEntry: newEntry });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));

    return newEntry;
  },

  updateEntry: async (id, updates) => {
    const entries = get().entries.map((entry) =>
      entry.id === id ? { ...entry, ...updates } : entry
    );

    set({ entries });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  },

  deleteEntry: async (id) => {
    const entries = get().entries.filter((entry) => entry.id !== id);
    set({ entries });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  },

  setCurrentEntry: (entry) => set({ currentEntry: entry }),

  loadEntries: async () => {
    try {
      set({ isLoading: true });
      const data = await AsyncStorage.getItem(STORAGE_KEY);

      if (data) {
        const entries = JSON.parse(data);
        // Sort by timestamp descending
        entries.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        set({ entries });
      }
    } catch (error) {
      console.error('Error loading BMI history:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  clearHistory: async () => {
    set({ entries: [], currentEntry: null });
    await AsyncStorage.removeItem(STORAGE_KEY);
  },

  // Getters
  getLatestEntry: () => {
    const entries = get().entries;
    return entries.length > 0 ? entries[0] : null;
  },

  getEntriesInRange: (startDate, endDate) => {
    return get().entries.filter((entry) => {
      const entryDate = new Date(entry.timestamp);
      return entryDate >= startDate && entryDate <= endDate;
    });
  },

  getEntriesByCategory: (category) => {
    return get().entries.filter((entry) => entry.category === category);
  },

  getTotalEntries: () => get().entries.length,

  canAddEntry: (isPremium) => {
    if (isPremium) return true;
    return get().entries.length < MAX_FREE_ENTRIES;
  },

  exportData: () => {
    return JSON.stringify(get().entries, null, 2);
  },

  importData: async (jsonData) => {
    try {
      const entries = JSON.parse(jsonData);

      // Validate data structure
      if (!Array.isArray(entries)) {
        throw new Error('Invalid data format');
      }

      set({ entries });
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));

      return { success: true, count: entries.length };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
}));
