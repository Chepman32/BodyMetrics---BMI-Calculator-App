import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { LightColors, DarkColors } from '../../constants/colors';
import { Typography, FontSize } from '../../constants/typography';
import { Metrics } from '../../constants/metrics';
import { AnimationConfig } from '../../constants/animations';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const AnimatedButton = ({
  title,
  onPress,
  variant = 'primary', // 'primary', 'secondary', 'outline', 'text'
  size = 'medium', // 'small', 'medium', 'large'
  disabled = false,
  loading = false,
  icon = null,
  fullWidth = false,
  style,
  textStyle,
  isDarkMode = false,
}) => {
  const scale = useSharedValue(1);
  const colors = isDarkMode ? DarkColors : LightColors;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, AnimationConfig.spring.snappy);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.spring.snappy);
  };

  const getButtonStyle = () => {
    const baseStyle = [styles.button, styles[`button_${size}`]];

    if (fullWidth) {
      baseStyle.push(styles.buttonFullWidth);
    }

    switch (variant) {
      case 'primary':
        baseStyle.push({
          backgroundColor: disabled ? colors.textSecondary : colors.primary,
        });
        break;
      case 'secondary':
        baseStyle.push({
          backgroundColor: disabled ? colors.textSecondary : colors.secondary,
        });
        break;
      case 'outline':
        baseStyle.push({
          backgroundColor: 'transparent',
          borderWidth: 2,
          borderColor: disabled ? colors.textSecondary : colors.primary,
        });
        break;
      case 'text':
        baseStyle.push({
          backgroundColor: 'transparent',
        });
        break;
      default:
        break;
    }

    if (disabled) {
      baseStyle.push(styles.buttonDisabled);
    }

    return baseStyle;
  };

  const getTextStyle = () => {
    const baseStyle = [styles.text, styles[`text_${size}`]];

    switch (variant) {
      case 'primary':
      case 'secondary':
        baseStyle.push({ color: '#FFFFFF' });
        break;
      case 'outline':
      case 'text':
        baseStyle.push({ color: disabled ? colors.textSecondary : colors.primary });
        break;
      default:
        break;
    }

    return baseStyle;
  };

  return (
    <AnimatedTouchable
      style={[animatedStyle, getButtonStyle(), style]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <>
          {icon && <>{icon}</>}
          <Text style={[getTextStyle(), textStyle]}>{title}</Text>
        </>
      )}
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Metrics.borderRadius.md,
    ...Metrics.shadow.small,
  },
  button_small: {
    paddingHorizontal: Metrics.spacing.md,
    paddingVertical: Metrics.spacing.sm,
    minHeight: 36,
  },
  button_medium: {
    paddingHorizontal: Metrics.spacing.lg,
    paddingVertical: Metrics.spacing.md,
    minHeight: 48,
  },
  button_large: {
    paddingHorizontal: Metrics.spacing.xl,
    paddingVertical: Metrics.spacing.base,
    minHeight: 56,
  },
  buttonFullWidth: {
    width: '100%',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  text: {
    ...Typography.bodyMedium,
    fontWeight: '600',
    textAlign: 'center',
  },
  text_small: {
    fontSize: FontSize.bodySmall,
  },
  text_medium: {
    fontSize: FontSize.bodyMedium,
  },
  text_large: {
    fontSize: FontSize.bodyLarge,
  },
});
