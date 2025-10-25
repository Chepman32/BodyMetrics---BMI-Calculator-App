import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import { LightColors, DarkColors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Metrics } from '../../constants/metrics';
import { AnimationConfig } from '../../constants/animations';

const { width, height } = Dimensions.get('window');

export const SplashScreen = ({ onComplete, isDarkMode = false }) => {
  const colors = isDarkMode ? DarkColors : LightColors;

  // Animation values
  const logoScale = useSharedValue(0);
  const logoOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(20);
  const backgroundOpacity = useSharedValue(0);

  useEffect(() => {
    // Background fade in
    backgroundOpacity.value = withTiming(1, {
      duration: 500,
      easing: Easing.ease,
    });

    // Logo animation sequence
    logoOpacity.value = withDelay(
      300,
      withTiming(1, { duration: 400 })
    );

    logoScale.value = withDelay(
      300,
      withSequence(
        withSpring(1.2, AnimationConfig.spring.bouncy),
        withSpring(1, AnimationConfig.spring.gentle)
      )
    );

    // Text animation
    textOpacity.value = withDelay(
      800,
      withTiming(1, { duration: 400 })
    );

    textTranslateY.value = withDelay(
      800,
      withSpring(0, AnimationConfig.spring.gentle)
    );

    // Complete animation and navigate
    setTimeout(() => {
      if (onComplete) {
        onComplete();
      }
    }, 2500);
  }, []);

  const backgroundStyle = useAnimatedStyle(() => ({
    opacity: backgroundOpacity.value,
  }));

  const logoContainerStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslateY.value }],
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Animated.View style={[styles.gradientBackground, backgroundStyle]}>
        {/* Gradient effect using colors */}
        <View
          style={[
            styles.gradient,
            {
              backgroundColor: colors.primary,
              opacity: 0.1,
            },
          ]}
        />
      </Animated.View>

      <View style={styles.content}>
        <Animated.View style={[styles.logoContainer, logoContainerStyle]}>
          {/* Logo - Using text for simplicity, can be replaced with Skia logo */}
          <View
            style={[
              styles.logoCircle,
              {
                backgroundColor: colors.primary,
              },
            ]}
          >
            <Text style={styles.logoText}>BM</Text>
          </View>
        </Animated.View>

        <Animated.View style={[styles.textContainer, textStyle]}>
          <Text style={[styles.appName, { color: colors.textPrimary }]}>
            BodyMetrics
          </Text>
          <Text style={[styles.tagline, { color: colors.textSecondary }]}>
            Track Your Health Journey
          </Text>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientBackground: {
    ...StyleSheet.absoluteFillObject,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    marginBottom: Metrics.spacing.xl,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    ...Metrics.shadow.large,
  },
  logoText: {
    fontSize: 48,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  textContainer: {
    alignItems: 'center',
  },
  appName: {
    ...Typography.h1,
    fontWeight: '700',
    marginBottom: Metrics.spacing.xs,
  },
  tagline: {
    ...Typography.bodyLarge,
  },
});
