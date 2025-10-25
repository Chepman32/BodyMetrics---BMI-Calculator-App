import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { LightColors, DarkColors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Metrics } from '../../constants/metrics';
import { AnimationConfig } from '../../constants/animations';

export const AnimatedInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  keyboardType = 'default',
  style,
  isDarkMode = false,
  icon,
  suffix,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const borderColor = useSharedValue(0);
  const labelPosition = useSharedValue(value ? 1 : 0);
  const shake = useSharedValue(0);

  const colors = isDarkMode ? DarkColors : LightColors;

  const animatedBorderStyle = useAnimatedStyle(() => ({
    borderColor: interpolateColor(
      borderColor.value,
      [0, 1, 2],
      [colors.border, colors.primary, colors.danger]
    ),
    borderWidth: borderColor.value > 0 ? 2 : 1,
  }));

  const animatedShakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shake.value }],
  }));

  const interpolateColor = (value, inputRange, outputRange) => {
    'worklet';
    if (value <= inputRange[0]) return outputRange[0];
    if (value >= inputRange[2]) return outputRange[2];
    if (value <= inputRange[1]) return outputRange[1];
    return outputRange[1];
  };

  React.useEffect(() => {
    if (error) {
      borderColor.value = withTiming(2, { duration: AnimationConfig.duration.short });
      shake.value = withSequence(
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(0, { duration: 50 })
      );
    } else if (isFocused) {
      borderColor.value = withTiming(1, { duration: AnimationConfig.duration.short });
    } else {
      borderColor.value = withTiming(0, { duration: AnimationConfig.duration.short });
    }
  }, [isFocused, error]);

  React.useEffect(() => {
    labelPosition.value = withSpring(value || isFocused ? 1 : 0, AnimationConfig.spring.gentle);
  }, [value, isFocused]);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <Animated.View style={[styles.container, style, animatedShakeStyle]}>
      {label && <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>}
      <Animated.View style={[styles.inputContainer, animatedBorderStyle]}>
        {icon && <View style={styles.iconContainer}>{icon}</View>}
        <TextInput
          style={[
            styles.input,
            {
              color: colors.textPrimary,
              flex: 1,
            },
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          keyboardType={keyboardType}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
        {suffix && <Text style={[styles.suffix, { color: colors.textSecondary }]}>{suffix}</Text>}
      </Animated.View>
      {error && <Text style={[styles.error, { color: colors.danger }]}>{error}</Text>}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: Metrics.spacing.sm,
  },
  label: {
    ...Typography.bodySmall,
    marginBottom: Metrics.spacing.xs,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Metrics.borderRadius.md,
    paddingHorizontal: Metrics.spacing.md,
    minHeight: 48,
  },
  iconContainer: {
    marginRight: Metrics.spacing.sm,
  },
  input: {
    ...Typography.bodyMedium,
    flex: 1,
    paddingVertical: Metrics.spacing.md,
  },
  suffix: {
    ...Typography.bodyMedium,
    marginLeft: Metrics.spacing.sm,
  },
  error: {
    ...Typography.bodySmall,
    marginTop: Metrics.spacing.xs,
  },
});
