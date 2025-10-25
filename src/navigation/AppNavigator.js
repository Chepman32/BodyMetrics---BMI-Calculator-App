import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Screens
import { SplashScreen } from '../screens/splash/SplashScreen';
import { OnboardingScreen } from '../screens/onboarding/OnboardingScreen';
import { CalculatorScreen } from '../screens/calculator/CalculatorScreen';
import { HistoryScreen } from '../screens/history/HistoryScreen';
import { InsightsScreen } from '../screens/insights/InsightsScreen';
import { SettingsScreen } from '../screens/settings/SettingsScreen';
import { PremiumScreen } from '../screens/premium/PremiumScreen';

// Stores
import { useUserStore } from '../store/userStore';
import { useSettingsStore } from '../store/settingsStore';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => {
  const isDarkMode = useSettingsStore((state) => state.isDarkMode);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
      }}
    >
      <Tab.Screen
        name="Calculator"
        component={CalculatorScreen}
        options={{
          tabBarLabel: 'Calculator',
          tabBarIcon: ({ focused }) => (
            <span>{focused ? '📊' : '📊'}</span>
          ),
        }}
      />
      <Tab.Screen
        name="History"
        component={HistoryScreen}
        options={{
          tabBarLabel: 'History',
          tabBarIcon: ({ focused }) => (
            <span>{focused ? '📈' : '📈'}</span>
          ),
        }}
      />
      <Tab.Screen
        name="Insights"
        component={InsightsScreen}
        options={{
          tabBarLabel: 'Insights',
          tabBarIcon: ({ focused }) => (
            <span>{focused ? '💡' : '💡'}</span>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  const hasCompletedOnboarding = useUserStore(
    (state) => state.hasCompletedOnboarding
  );
  const [showSplash, setShowSplash] = React.useState(true);
  const isDarkMode = useSettingsStore((state) => state.isDarkMode);

  React.useEffect(() => {
    // Auto-hide splash after timeout
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <SplashScreen
        onComplete={() => setShowSplash(false)}
        isDarkMode={isDarkMode}
      />
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          gestureEnabled: true,
          gestureDirection: 'horizontal',
        }}
      >
        {!hasCompletedOnboarding ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="Premium" component={PremiumScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
