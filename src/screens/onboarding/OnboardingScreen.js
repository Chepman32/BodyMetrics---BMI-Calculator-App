import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  withSpring,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { AnimatedButton } from '../../components/animated/AnimatedButton';
import { LightColors, DarkColors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Metrics } from '../../constants/metrics';
import { AnimationConfig } from '../../constants/animations';

const { width, height } = Dimensions.get('window');

const ONBOARDING_SCREENS = [
  {
    id: 1,
    title: 'Track Your Health Journey',
    subtitle: 'Calculate BMI, monitor trends, achieve goals',
    icon: '📊',
  },
  {
    id: 2,
    title: 'Powerful Features',
    subtitle: 'Instant calculations, historical tracking, personalized insights',
    icon: '⚡',
  },
  {
    id: 3,
    title: "You're All Set!",
    subtitle: 'Start calculating your BMI',
    icon: '✓',
  },
];

export const OnboardingScreen = ({ onComplete, isDarkMode = false }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const scrollX = useSharedValue(0);
  const scrollViewRef = useRef(null);
  const colors = isDarkMode ? DarkColors : LightColors;

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const handleNext = () => {
    if (currentPage < ONBOARDING_SCREENS.length - 1) {
      const nextPage = currentPage + 1;
      scrollViewRef.current?.scrollTo({
        x: nextPage * width,
        animated: true,
      });
      setCurrentPage(nextPage);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Skip button */}
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={[styles.skipText, { color: colors.textSecondary }]}>
          Skip
        </Text>
      </TouchableOpacity>

      {/* Scrollable content */}
      <Animated.ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(event) => {
          const page = Math.round(event.nativeEvent.contentOffset.x / width);
          setCurrentPage(page);
        }}
      >
        {ONBOARDING_SCREENS.map((screen, index) => (
          <View key={screen.id} style={[styles.page, { width }]}>
            <View style={styles.content}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: colors.primary + '20' },
                ]}
              >
                <Text style={styles.icon}>{screen.icon}</Text>
              </View>

              <Text style={[styles.title, { color: colors.textPrimary }]}>
                {screen.title}
              </Text>

              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                {screen.subtitle}
              </Text>
            </View>
          </View>
        ))}
      </Animated.ScrollView>

      {/* Page indicators */}
      <View style={styles.indicatorContainer}>
        {ONBOARDING_SCREENS.map((_, index) => {
          const dotStyle = useAnimatedStyle(() => {
            const inputRange = [
              (index - 1) * width,
              index * width,
              (index + 1) * width,
            ];

            const scale = interpolate(
              scrollX.value,
              inputRange,
              [0.8, 1.2, 0.8],
              Extrapolate.CLAMP
            );

            const opacity = interpolate(
              scrollX.value,
              inputRange,
              [0.3, 1, 0.3],
              Extrapolate.CLAMP
            );

            return {
              transform: [{ scale }],
              opacity,
            };
          });

          return (
            <Animated.View
              key={index}
              style={[
                styles.dot,
                { backgroundColor: colors.primary },
                dotStyle,
              ]}
            />
          );
        })}
      </View>

      {/* Next/Get Started button */}
      <View style={styles.buttonContainer}>
        <AnimatedButton
          title={
            currentPage === ONBOARDING_SCREENS.length - 1
              ? 'Get Started'
              : 'Next'
          }
          onPress={handleNext}
          variant="primary"
          size="large"
          fullWidth
          isDarkMode={isDarkMode}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10,
    padding: Metrics.spacing.sm,
  },
  skipText: {
    ...Typography.bodyMedium,
    fontWeight: '600',
  },
  page: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: Metrics.screenPadding.horizontal * 2,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Metrics.spacing.xxl,
  },
  icon: {
    fontSize: 64,
  },
  title: {
    ...Typography.h1,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: Metrics.spacing.base,
  },
  subtitle: {
    ...Typography.bodyLarge,
    textAlign: 'center',
    lineHeight: 24,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Metrics.spacing.xl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  buttonContainer: {
    paddingHorizontal: Metrics.screenPadding.horizontal,
    paddingBottom: Metrics.spacing.xl,
  },
});
