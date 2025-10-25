import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { AnimatedButton } from '../animated/AnimatedButton';
import { LightColors, DarkColors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Metrics } from '../../constants/metrics';
import { kgToLb, lbToKg } from '../../utils/calculations';

export const WeightPicker = ({
  value,
  unit = 'metric',
  onConfirm,
  onCancel,
  isDarkMode = false,
}) => {
  const colors = isDarkMode ? DarkColors : LightColors;

  const [selectedWeight, setSelectedWeight] = useState(value);

  // Generate weight options for metric (30-200 kg)
  const generateMetricOptions = () => {
    const options = [];
    for (let i = 30; i <= 200; i += 0.5) {
      options.push(i);
    }
    return options;
  };

  // Generate weight options for imperial (66-440 lb)
  const generateImperialOptions = () => {
    const options = [];
    for (let i = 66; i <= 440; i += 0.5) {
      options.push(i);
    }
    return options;
  };

  const handleConfirm = () => {
    onConfirm(selectedWeight);
  };

  const renderMetricPicker = () => {
    const options = generateMetricOptions();

    return (
      <ScrollView
        style={styles.pickerList}
        contentContainerStyle={styles.pickerContent}
      >
        {options.map((weight) => (
          <TouchableOpacity
            key={weight}
            style={[
              styles.pickerItem,
              selectedWeight === weight && {
                backgroundColor: colors.primary + '20',
              },
            ]}
            onPress={() => setSelectedWeight(weight)}
          >
            <Text
              style={[
                styles.pickerItemText,
                {
                  color:
                    selectedWeight === weight
                      ? colors.primary
                      : colors.textPrimary,
                  fontWeight: selectedWeight === weight ? '700' : '400',
                },
              ]}
            >
              {weight.toFixed(1)} kg
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  const renderImperialPicker = () => {
    const options = generateImperialOptions();
    const selectedLb = kgToLb(selectedWeight);

    return (
      <ScrollView
        style={styles.pickerList}
        contentContainerStyle={styles.pickerContent}
      >
        {options.map((weightLb) => {
          const isSelected = Math.abs(weightLb - selectedLb) < 0.1;
          const weightKg = lbToKg(weightLb);

          return (
            <TouchableOpacity
              key={weightLb}
              style={[
                styles.pickerItem,
                isSelected && {
                  backgroundColor: colors.primary + '20',
                },
              ]}
              onPress={() => setSelectedWeight(weightKg)}
            >
              <Text
                style={[
                  styles.pickerItemText,
                  {
                    color: isSelected ? colors.primary : colors.textPrimary,
                    fontWeight: isSelected ? '700' : '400',
                  },
                ]}
              >
                {weightLb.toFixed(1)} lb
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={onCancel}
      />

      <View style={[styles.modal, { backgroundColor: colors.surface }]}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            Select Weight
          </Text>
          <TouchableOpacity onPress={onCancel}>
            <Text style={[styles.closeButton, { color: colors.textSecondary }]}>
              ✕
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.pickerContainer}>
          {unit === 'metric' ? renderMetricPicker() : renderImperialPicker()}
        </View>

        <View style={styles.footer}>
          <AnimatedButton
            title="Confirm"
            onPress={handleConfirm}
            variant="primary"
            size="large"
            fullWidth
            isDarkMode={isDarkMode}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modal: {
    borderTopLeftRadius: Metrics.borderRadius.xl,
    borderTopRightRadius: Metrics.borderRadius.xl,
    maxHeight: '70%',
    ...Metrics.shadow.large,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Metrics.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  title: {
    ...Typography.h3,
    fontWeight: '700',
  },
  closeButton: {
    fontSize: 24,
    padding: Metrics.spacing.sm,
  },
  pickerContainer: {
    flex: 1,
  },
  pickerList: {
    flex: 1,
  },
  pickerContent: {
    padding: Metrics.spacing.base,
  },
  pickerItem: {
    paddingVertical: Metrics.spacing.md,
    paddingHorizontal: Metrics.spacing.lg,
    borderRadius: Metrics.borderRadius.md,
    marginVertical: Metrics.spacing.xs,
  },
  pickerItemText: {
    ...Typography.bodyLarge,
    textAlign: 'center',
  },
  footer: {
    padding: Metrics.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
});
