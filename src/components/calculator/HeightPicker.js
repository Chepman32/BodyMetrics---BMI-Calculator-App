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
import { cmToFeetInches, feetInchesToCm } from '../../utils/calculations';

export const HeightPicker = ({
  value,
  unit = 'metric',
  onConfirm,
  onCancel,
  isDarkMode = false,
}) => {
  const colors = isDarkMode ? DarkColors : LightColors;

  const [selectedHeight, setSelectedHeight] = useState(value);

  // Generate height options for metric (100-250 cm)
  const generateMetricOptions = () => {
    const options = [];
    for (let i = 100; i <= 250; i++) {
      options.push(i);
    }
    return options;
  };

  // Generate height options for imperial (3-8 feet)
  const generateImperialOptions = () => {
    const options = [];
    for (let feet = 3; feet <= 8; feet++) {
      for (let inches = 0; inches < 12; inches++) {
        options.push({ feet, inches });
      }
    }
    return options;
  };

  const handleConfirm = () => {
    onConfirm(selectedHeight);
  };

  const renderMetricPicker = () => {
    const options = generateMetricOptions();

    return (
      <ScrollView
        style={styles.pickerList}
        contentContainerStyle={styles.pickerContent}
      >
        {options.map((height) => (
          <TouchableOpacity
            key={height}
            style={[
              styles.pickerItem,
              selectedHeight === height && {
                backgroundColor: colors.primary + '20',
              },
            ]}
            onPress={() => setSelectedHeight(height)}
          >
            <Text
              style={[
                styles.pickerItemText,
                {
                  color:
                    selectedHeight === height
                      ? colors.primary
                      : colors.textPrimary,
                  fontWeight: selectedHeight === height ? '700' : '400',
                },
              ]}
            >
              {height} cm
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  const renderImperialPicker = () => {
    const options = generateImperialOptions();
    const { feet: selectedFeet, inches: selectedInches } = cmToFeetInches(selectedHeight);

    return (
      <ScrollView
        style={styles.pickerList}
        contentContainerStyle={styles.pickerContent}
      >
        {options.map((option, index) => {
          const isSelected =
            option.feet === selectedFeet && option.inches === selectedInches;
          const heightCm = feetInchesToCm(option.feet, option.inches);

          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.pickerItem,
                isSelected && {
                  backgroundColor: colors.primary + '20',
                },
              ]}
              onPress={() => setSelectedHeight(heightCm)}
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
                {option.feet}' {option.inches}"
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
            Select Height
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
