import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

export const Metrics = {
  screenWidth: width,
  screenHeight: height,

  // Spacing scale (based on 8px)
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
    huge: 96,
  },

  // Screen padding
  screenPadding: {
    horizontal: 20,
    vertical: 16,
  },

  // Border radius
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    round: 9999,
  },

  // Shadows
  shadow: {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4,
    },
    large: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 8,
    },
  },

  // Touch targets
  minTouchTarget: 44,

  // Animation durations (ms)
  animation: {
    micro: 150,
    short: 200,
    standard: 300,
    medium: 400,
    long: 500,
    extraLong: 800,
  },

  // Status bar
  statusBarHeight: Platform.select({
    ios: 44,
    android: 0,
  }),
};
