import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { InputCard } from '../../components/common/InputCard';
import { AnimatedButton } from '../../components/animated/AnimatedButton';
import { BMIResultDisplay } from '../../components/calculator/BMIResultDisplay';
import { HeightPicker } from '../../components/calculator/HeightPicker';
import { WeightPicker } from '../../components/calculator/WeightPicker';
import { LightColors, DarkColors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Metrics } from '../../constants/metrics';
import {
  calculateBMIMetric,
  calculateBMIImperial,
  getBMICategory,
  cmToFeetInches,
  kgToLb,
} from '../../utils/calculations';
import { formatHeightMetric, formatHeightImperial, formatWeight } from '../../utils/formatters';
import { validateBMIInputs } from '../../utils/validators';
import { useBMIStore } from '../../store/bmiStore';
import { useUserStore } from '../../store/userStore';
import { usePremiumStore } from '../../store/premiumStore';

export const CalculatorScreen = ({ navigation, isDarkMode = false }) => {
  const colors = isDarkMode ? DarkColors : LightColors;
  const preferredUnits = useUserStore((state) => state.user.preferredUnits);
  const isPremium = usePremiumStore((state) => state.isPremium);
  const addEntry = useBMIStore((state) => state.addEntry);

  // Input states
  const [heightCm, setHeightCm] = useState(170);
  const [weightKg, setWeightKg] = useState(70);
  const [age, setAge] = useState(null);
  const [gender, setGender] = useState(null);

  // Modal states
  const [heightPickerVisible, setHeightPickerVisible] = useState(false);
  const [weightPickerVisible, setWeightPickerVisible] = useState(false);

  // Result state
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleCalculate = () => {
    // Validate inputs
    const validation = validateBMIInputs(heightCm, weightKg, 'metric');

    if (!validation.valid) {
      setError(validation.errors.height || validation.errors.weight);
      return;
    }

    // Calculate BMI
    const bmi = calculateBMIMetric(weightKg, heightCm);
    const category = getBMICategory(bmi);

    const newResult = {
      bmi,
      category,
      height: heightCm,
      weight: weightKg,
      heightUnit: 'cm',
      weightUnit: 'kg',
      age,
      gender,
    };

    setResult(newResult);
    setError(null);

    // Save to history
    addEntry(newResult, isPremium);
  };

  const handleSaveResult = () => {
    if (result) {
      // Already saved in handleCalculate
      // Show success message or navigate to history
      navigation.navigate('History');
    }
  };

  const getDisplayHeight = () => {
    if (preferredUnits === 'metric') {
      return formatHeightMetric(heightCm);
    } else {
      const { feet, inches } = cmToFeetInches(heightCm);
      return formatHeightImperial(feet, inches);
    }
  };

  const getDisplayWeight = () => {
    if (preferredUnits === 'metric') {
      return formatWeight(weightKg, 'kg');
    } else {
      return formatWeight(kgToLb(weightKg), 'lb');
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.title, { color: colors.textPrimary }]}>
              BMI Calculator
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Calculate your Body Mass Index
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('Settings')}
            style={styles.settingsButton}
          >
            <Text style={{ fontSize: 24 }}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Input Cards */}
        <View style={styles.inputSection}>
          <InputCard
            icon={<Text style={{ fontSize: 24 }}>📏</Text>}
            label="Height"
            value={getDisplayHeight()}
            onPress={() => setHeightPickerVisible(true)}
            isDarkMode={isDarkMode}
          />

          <InputCard
            icon={<Text style={{ fontSize: 24 }}>⚖️</Text>}
            label="Weight"
            value={getDisplayWeight()}
            onPress={() => setWeightPickerVisible(true)}
            isDarkMode={isDarkMode}
          />
        </View>

        {/* Calculate Button */}
        <View style={styles.calculateButtonContainer}>
          <AnimatedButton
            title="Calculate BMI"
            onPress={handleCalculate}
            variant="primary"
            size="large"
            fullWidth
            isDarkMode={isDarkMode}
          />
        </View>

        {/* Error Message */}
        {error && (
          <View style={[styles.errorContainer, { backgroundColor: colors.danger + '20' }]}>
            <Text style={[styles.errorText, { color: colors.danger }]}>
              {error}
            </Text>
          </View>
        )}

        {/* Result Display */}
        {result && (
          <View style={styles.resultSection}>
            <BMIResultDisplay
              bmi={result.bmi}
              category={result.category}
              isDarkMode={isDarkMode}
            />

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <AnimatedButton
                title="View History"
                onPress={() => navigation.navigate('History')}
                variant="outline"
                size="medium"
                style={styles.actionButton}
                isDarkMode={isDarkMode}
              />
              <AnimatedButton
                title="Insights"
                onPress={() => navigation.navigate('Insights')}
                variant="outline"
                size="medium"
                style={styles.actionButton}
                isDarkMode={isDarkMode}
              />
            </View>
          </View>
        )}
      </ScrollView>

      {/* Height Picker Modal */}
      <Modal
        visible={heightPickerVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setHeightPickerVisible(false)}
      >
        <HeightPicker
          value={heightCm}
          unit={preferredUnits}
          onConfirm={(value) => {
            setHeightCm(value);
            setHeightPickerVisible(false);
          }}
          onCancel={() => setHeightPickerVisible(false)}
          isDarkMode={isDarkMode}
        />
      </Modal>

      {/* Weight Picker Modal */}
      <Modal
        visible={weightPickerVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setWeightPickerVisible(false)}
      >
        <WeightPicker
          value={weightKg}
          unit={preferredUnits}
          onConfirm={(value) => {
            setWeightKg(value);
            setWeightPickerVisible(false);
          }}
          onCancel={() => setWeightPickerVisible(false)}
          isDarkMode={isDarkMode}
        />
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Metrics.screenPadding.horizontal,
    paddingBottom: Metrics.spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: Metrics.spacing.base,
    marginBottom: Metrics.spacing.xl,
  },
  title: {
    ...Typography.h2,
    fontWeight: '700',
  },
  subtitle: {
    ...Typography.bodyMedium,
    marginTop: Metrics.spacing.xs,
  },
  settingsButton: {
    padding: Metrics.spacing.sm,
  },
  inputSection: {
    marginBottom: Metrics.spacing.lg,
  },
  calculateButtonContainer: {
    marginVertical: Metrics.spacing.lg,
  },
  errorContainer: {
    padding: Metrics.spacing.md,
    borderRadius: Metrics.borderRadius.md,
    marginBottom: Metrics.spacing.lg,
  },
  errorText: {
    ...Typography.bodyMedium,
    textAlign: 'center',
  },
  resultSection: {
    marginTop: Metrics.spacing.lg,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Metrics.spacing.lg,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: Metrics.spacing.xs,
  },
});
