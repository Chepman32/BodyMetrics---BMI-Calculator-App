import { Easing } from 'react-native-reanimated';

export const AnimationConfig = {
  // Easing curves
  easing: {
    standard: Easing.bezier(0.4, 0.0, 0.2, 1),
    enter: Easing.bezier(0.0, 0.0, 0.2, 1),
    exit: Easing.bezier(0.4, 0.0, 1, 1),
    sharp: Easing.bezier(0.4, 0.0, 0.6, 1),
  },

  // Spring configs
  spring: {
    gentle: {
      damping: 20,
      stiffness: 90,
      mass: 1,
    },
    standard: {
      damping: 15,
      stiffness: 150,
      mass: 1,
    },
    bouncy: {
      damping: 10,
      stiffness: 100,
      mass: 1,
    },
    snappy: {
      damping: 25,
      stiffness: 200,
      mass: 0.8,
    },
  },

  // Duration presets
  duration: {
    micro: 150,
    short: 200,
    standard: 300,
    medium: 400,
    long: 500,
    extraLong: 800,
  },
};
