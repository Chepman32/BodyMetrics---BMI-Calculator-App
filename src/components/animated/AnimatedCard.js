import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { LightColors, DarkColors } from '../../constants/colors';
import { Metrics } from '../../constants/metrics';
import { AnimationConfig } from '../../constants/animations';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const AnimatedCard = ({
  children,
  onPress,
  style,
  elevation = 'medium', // 'small', 'medium', 'large'
  animated = true,
  isDarkMode = false,
}) => {
  const scale = useSharedValue(1);
  const shadowOpacity = useSharedValue(
    elevation === 'small' ? 0.1 : elevation === 'medium' ? 0.15 : 0.2
  );

  const colors = isDarkMode ? DarkColors : LightColors;

  const animatedStyle = useAnimatedStyle(() => {
    if (!animated) {
      return {};
    }

    return {
      transform: [{ scale: scale.value }],
      shadowOpacity: shadowOpacity.value,
    };
  });

  const handlePressIn = () => {
    if (animated && onPress) {
      scale.value = withSpring(0.98, AnimationConfig.spring.snappy);
      shadowOpacity.value = withTiming(
        elevation === 'small' ? 0.05 : elevation === 'medium' ? 0.1 : 0.15,
        { duration: AnimationConfig.duration.micro }
      );
    }
  };

  const handlePressOut = () => {
    if (animated && onPress) {
      scale.value = withSpring(1, AnimationConfig.spring.snappy);
      shadowOpacity.value = withTiming(
        elevation === 'small' ? 0.1 : elevation === 'medium' ? 0.15 : 0.2,
        { duration: AnimationConfig.duration.micro }
      );
    }
  };

  const getShadowStyle = () => {
    return Metrics.shadow[elevation] || Metrics.shadow.medium;
  };

  const Container = onPress ? AnimatedTouchable : Animated.View;

  return (
    <Container
      style={[
        styles.card,
        { backgroundColor: colors.surface },
        getShadowStyle(),
        animatedStyle,
        style,
      ]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
      disabled={!onPress}
    >
      {children}
    </Container>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: Metrics.borderRadius.lg,
    padding: Metrics.spacing.base,
    marginVertical: Metrics.spacing.sm,
  },
});
