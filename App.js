import React, { useEffect } from 'react';
import { StatusBar, LogBox } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Navigation
import { AppNavigator } from './src/navigation/AppNavigator';

// Stores
import { useUserStore } from './src/store/userStore';
import { useSettingsStore } from './src/store/settingsStore';
import { useBMIStore } from './src/store/bmiStore';
import { usePremiumStore } from './src/store/premiumStore';

// Ignore specific warnings for development
LogBox.ignoreLogs([
  'Non-serializable values were found in the navigation state',
]);

const App = () => {
  const loadUser = useUserStore((state) => state.loadUser);
  const loadSettings = useSettingsStore((state) => state.loadSettings);
  const loadEntries = useBMIStore((state) => state.loadEntries);
  const loadPremiumStatus = usePremiumStore((state) => state.loadPremiumStatus);
  const isDarkMode = useSettingsStore((state) => state.isDarkMode);

  useEffect(() => {
    // Load all persisted data on app start
    const initializeApp = async () => {
      try {
        await Promise.all([
          loadUser(),
          loadSettings(),
          loadEntries(),
          loadPremiumStatus(),
        ]);
      } catch (error) {
        console.error('Error initializing app:', error);
      }
    };

    initializeApp();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor="transparent"
          translucent
        />
        <AppNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
