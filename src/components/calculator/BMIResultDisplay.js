import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { AnimatedCard } from '../animated/AnimatedCard';
import { LightColors, DarkColors, getBMICategoryColor } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Metrics } from '../../constants/metrics';
import { AnimationConfig } from '../../constants/animations';
import { formatBMI, formatCategoryName } from '../../utils/formatters';

export const BMIResultDisplay = ({ bmi, category, isDarkMode = false }) => {
  const colors = isDarkMode ? DarkColors : LightColors;
  const categoryColor = getBMICategoryColor(category, isDarkMode);

  // Animation values
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const rotation = useSharedValue(0);

  useEffect(() => {
    // Animate on mount
    scale.value = withSequence(
      withSpring(1.2, AnimationConfig.spring.bouncy),
      withSpring(1, AnimationConfig.spring.gentle)
    );

    opacity.value = withTiming(1, {
      duration: AnimationConfig.duration.medium,
    });

    rotation.value = withSequence(
      withTiming(5, { duration: 100 }),
      withTiming(-5, { duration: 100 }),
      withTiming(0, { duration: 100 })
    );
  }, [bmi]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotation.value}deg` },
    ],
    opacity: opacity.value,
  }));

  const getCategoryIcon = () => {
    switch (category) {
      case 'underweight':
        return '↓';
      case 'normal':
        return '✓';
      case 'overweight':
        return '↑';
      case 'obese':
        return '⚠';
      default:
        return '';
    }
  };

  const getHealthMessage = () => {
    switch (category) {
      case 'underweight':
        return 'Your BMI is below the healthy range';
      case 'normal':
        return 'Your BMI is in the healthy range';
      case 'overweight':
        return 'Your BMI is above the healthy range';
      case 'obese':
        return 'Your BMI indicates obesity';
      default:
        return '';
    }
  };

  return (
    <Animated.View style={animatedStyle}>
      <AnimatedCard
        elevation="large"
        animated={false}
        isDarkMode={isDarkMode}
        style={styles.card}
      >
        {/* BMI Value */}
        <View style={styles.bmiContainer}>
          <Text style={[styles.bmiLabel, { color: colors.textSecondary }]}>
            Your BMI
          </Text>
          <View style={styles.bmiValueContainer}>
            <Text
              style={[
                styles.bmiValue,
                { color: categoryColor },
              ]}
            >
              {formatBMI(bmi)}
            </Text>
          </View>
        </View>

        {/* Category Badge */}
        <View
          style={[
            styles.categoryBadge,
            { backgroundColor: categoryColor + '20' },
          ]}
        >
          <Text style={{ fontSize: 20, marginRight: 8 }}>
            {getCategoryIcon()}
          </Text>
          <Text
            style={[
              styles.categoryText,
              { color: categoryColor },
            ]}
          >
            {formatCategoryName(category)}
          </Text>
        </View>

        {/* Health Message */}
        <Text style={[styles.healthMessage, { color: colors.textSecondary }]}>
          {getHealthMessage()}
        </Text>

        {/* BMI Gauge/Bar */}
        <View style={styles.gaugeContainer}>
          <BMIGauge bmi={bmi} isDarkMode={isDarkMode} />
        </View>
      </AnimatedCard>
    </Animated.View>
  );
};

const BMIGauge = ({ bmi, isDarkMode }) => {
  const colors = isDarkMode ? DarkColors : LightColors;

  const ranges = [
    { min: 0, max: 18.5, color: colors.underweight, label: 'Under' },
    { min: 18.5, max: 25, color: colors.normal, label: 'Normal' },
    { min: 25, max: 30, color: colors.overweight, label: 'Over' },
    { min: 30, max: 50, color: colors.obese, label: 'Obese' },
  ];

  const getIndicatorPosition = () => {
    const maxBMI = 40;
    const position = Math.min((bmi / maxBMI) * 100, 100);
    return `${position}%`;
  };

  const indicatorLeft = useSharedValue(0);

  useEffect(() => {
    const maxBMI = 40;
    const position = Math.min((bmi / maxBMI) * 100, 100);
    indicatorLeft.value = withSpring(position, AnimationConfig.spring.gentle);
  }, [bmi]);

  const indicatorStyle = useAnimatedStyle(() => ({
    left: `${indicatorLeft.value}%`,
  }));

  return (
    <View style={styles.gauge}>
      <View style={styles.gaugeBar}>
        {ranges.map((range, index) => {
          const width =
            index === 0
              ? (18.5 / 40) * 100
              : index === 1
              ? ((25 - 18.5) / 40) * 100
              : index === 2
              ? ((30 - 25) / 40) * 100
              : ((40 - 30) / 40) * 100;

          return (
            <View
              key={index}
              style={[
                styles.gaugeSegment,
                {
                  width: `${width}%`,
                  backgroundColor: range.color,
                },
              ]}
            />
          );
        })}
      </View>

      {/* Indicator */}
      <Animated.View
        style={[
          styles.indicator,
          indicatorStyle,
          { backgroundColor: colors.textPrimary },
        ]}
      >
        <View
          style={[
            styles.indicatorDot,
            { backgroundColor: colors.textPrimary },
          ]}
        />
      </Animated.View>

      {/* Labels */}
      <View style={styles.gaugeLabels}>
        <Text style={[styles.gaugeLabel, { color: colors.textSecondary }]}>
          18.5
        </Text>
        <Text style={[styles.gaugeLabel, { color: colors.textSecondary }]}>
          25
        </Text>
        <Text style={[styles.gaugeLabel, { color: colors.textSecondary }]}>
          30
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: Metrics.spacing.lg,
  },
  bmiContainer: {
    alignItems: 'center',
    marginBottom: Metrics.spacing.lg,
  },
  bmiLabel: {
    ...Typography.bodyLarge,
    marginBottom: Metrics.spacing.sm,
  },
  bmiValueContainer: {
    alignItems: 'center',
  },
  bmiValue: {
    fontSize: 72,
    fontWeight: '700',
    lineHeight: 86,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignSelf: 'center',
    paddingHorizontal: Metrics.spacing.lg,
    paddingVertical: Metrics.spacing.md,
    borderRadius: Metrics.borderRadius.round,
    marginBottom: Metrics.spacing.base,
    alignItems: 'center',
  },
  categoryText: {
    ...Typography.h4,
    fontWeight: '700',
  },
  healthMessage: {
    ...Typography.bodyMedium,
    textAlign: 'center',
    marginBottom: Metrics.spacing.lg,
  },
  gaugeContainer: {
    marginTop: Metrics.spacing.base,
  },
  gauge: {
    position: 'relative',
    paddingVertical: Metrics.spacing.base,
  },
  gaugeBar: {
    flexDirection: 'row',
    height: 12,
    borderRadius: Metrics.borderRadius.md,
    overflow: 'hidden',
  },
  gaugeSegment: {
    height: '100%',
  },
  indicator: {
    position: 'absolute',
    top: 0,
    marginLeft: -6,
    alignItems: 'center',
  },
  indicatorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginBottom: 4,
  },
  gaugeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Metrics.spacing.sm,
    paddingHorizontal: Metrics.spacing.xs,
  },
  gaugeLabel: {
    ...Typography.bodySmall,
  },
});
