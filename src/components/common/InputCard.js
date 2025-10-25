import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AnimatedCard } from '../animated/AnimatedCard';
import { LightColors, DarkColors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Metrics } from '../../constants/metrics';

export const InputCard = ({
  icon,
  label,
  value,
  unit,
  onPress,
  isDarkMode = false,
}) => {
  const colors = isDarkMode ? DarkColors : LightColors;

  return (
    <AnimatedCard
      onPress={onPress}
      style={styles.card}
      isDarkMode={isDarkMode}
    >
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          {icon}
        </View>
        <View style={styles.textContainer}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>
            {label}
          </Text>
          <View style={styles.valueContainer}>
            <Text style={[styles.value, { color: colors.textPrimary }]}>
              {value || '--'}
            </Text>
            {unit && (
              <Text style={[styles.unit, { color: colors.textSecondary }]}>
                {unit}
              </Text>
            )}
          </View>
        </View>
      </View>
    </AnimatedCard>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: Metrics.spacing.sm,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: Metrics.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Metrics.spacing.base,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    ...Typography.bodySmall,
    fontWeight: '600',
    marginBottom: Metrics.spacing.xs,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  value: {
    ...Typography.h2,
    fontWeight: '700',
  },
  unit: {
    ...Typography.bodyLarge,
    marginLeft: Metrics.spacing.xs,
  },
});
