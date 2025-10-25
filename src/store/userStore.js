import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@bodymetrics_user';

export const useUserStore = create((set, get) => ({
  // User profile state
  user: {
    id: null,
    name: '',
    birthDate: null,
    gender: null,
    preferredUnits: 'metric',
    createdAt: null,
    isPremium: false,
  },

  // Loading state
  isLoading: false,
  hasCompletedOnboarding: false,

  // Actions
  setUser: (userData) => set({ user: { ...get().user, ...userData } }),

  updateProfile: async (updates) => {
    const newUser = { ...get().user, ...updates };
    set({ user: newUser });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
  },

  setPreferredUnits: async (units) => {
    const newUser = { ...get().user, preferredUnits: units };
    set({ user: newUser });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
  },

  setPremiumStatus: async (isPremium) => {
    const newUser = { ...get().user, isPremium };
    set({ user: newUser });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
  },

  completeOnboarding: async () => {
    set({ hasCompletedOnboarding: true });
    await AsyncStorage.setItem('@bodymetrics_onboarding', 'completed');
  },

  loadUser: async () => {
    try {
      set({ isLoading: true });
      const userData = await AsyncStorage.getItem(STORAGE_KEY);
      const onboardingStatus = await AsyncStorage.getItem('@bodymetrics_onboarding');

      if (userData) {
        set({ user: JSON.parse(userData) });
      }

      if (onboardingStatus === 'completed') {
        set({ hasCompletedOnboarding: true });
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  resetUser: async () => {
    set({
      user: {
        id: null,
        name: '',
        birthDate: null,
        gender: null,
        preferredUnits: 'metric',
        createdAt: null,
        isPremium: false,
      },
      hasCompletedOnboarding: false,
    });
    await AsyncStorage.removeItem(STORAGE_KEY);
    await AsyncStorage.removeItem('@bodymetrics_onboarding');
  },
}));
