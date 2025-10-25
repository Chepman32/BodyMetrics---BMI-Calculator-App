import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appearance } from 'react-native';

const STORAGE_KEY = '@bodymetrics_settings';

const defaultSettings = {
  theme: 'auto', // 'light', 'dark', 'auto'
  notifications: {
    enabled: true,
    reminderTime: '09:00',
    frequency: 'weekly', // 'daily', 'weekly', 'monthly'
    achievementsEnabled: true,
    tipsEnabled: true,
  },
  units: 'metric', // 'metric', 'imperial'
  fontSize: 'medium', // 'small', 'medium', 'large'
  hapticFeedback: true,
  soundEffects: false,
  reduceMotion: false,
};

export const useSettingsStore = create((set, get) => ({
  settings: defaultSettings,
  isDarkMode: Appearance.getColorScheme() === 'dark',
  isLoading: false,

  // Theme actions
  setTheme: async (theme) => {
    const newSettings = { ...get().settings, theme };
    set({ settings: newSettings });

    // Update dark mode state based on theme
    if (theme === 'auto') {
      const isDark = Appearance.getColorScheme() === 'dark';
      set({ isDarkMode: isDark });
    } else {
      set({ isDarkMode: theme === 'dark' });
    }

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
  },

  setDarkMode: (isDark) => set({ isDarkMode: isDark }),

  // Notification settings
  setNotificationSettings: async (notificationSettings) => {
    const newSettings = {
      ...get().settings,
      notifications: { ...get().settings.notifications, ...notificationSettings },
    };
    set({ settings: newSettings });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
  },

  toggleNotifications: async () => {
    const enabled = !get().settings.notifications.enabled;
    const newSettings = {
      ...get().settings,
      notifications: { ...get().settings.notifications, enabled },
    };
    set({ settings: newSettings });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
  },

  // Unit settings
  setUnits: async (units) => {
    const newSettings = { ...get().settings, units };
    set({ settings: newSettings });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
  },

  // Font size
  setFontSize: async (fontSize) => {
    const newSettings = { ...get().settings, fontSize };
    set({ settings: newSettings });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
  },

  // Haptic feedback
  toggleHapticFeedback: async () => {
    const hapticFeedback = !get().settings.hapticFeedback;
    const newSettings = { ...get().settings, hapticFeedback };
    set({ settings: newSettings });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
  },

  // Sound effects
  toggleSoundEffects: async () => {
    const soundEffects = !get().settings.soundEffects;
    const newSettings = { ...get().settings, soundEffects };
    set({ settings: newSettings });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
  },

  // Reduce motion
  toggleReduceMotion: async () => {
    const reduceMotion = !get().settings.reduceMotion;
    const newSettings = { ...get().settings, reduceMotion };
    set({ settings: newSettings });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
  },

  // Load settings
  loadSettings: async () => {
    try {
      set({ isLoading: true });
      const data = await AsyncStorage.getItem(STORAGE_KEY);

      if (data) {
        const settings = JSON.parse(data);
        set({ settings: { ...defaultSettings, ...settings } });

        // Update dark mode based on theme
        if (settings.theme === 'auto') {
          const isDark = Appearance.getColorScheme() === 'dark';
          set({ isDarkMode: isDark });
        } else {
          set({ isDarkMode: settings.theme === 'dark' });
        }
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  // Reset settings
  resetSettings: async () => {
    set({ settings: defaultSettings });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(defaultSettings));
  },
}));

// Listen to system appearance changes
Appearance.addChangeListener(({ colorScheme }) => {
  const { settings, setDarkMode } = useSettingsStore.getState();
  if (settings.theme === 'auto') {
    setDarkMode(colorScheme === 'dark');
  }
});
