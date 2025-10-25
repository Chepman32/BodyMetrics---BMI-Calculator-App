/**
 * BMI Calculation Utilities
 */

// Calculate BMI from metric units (kg, cm)
export const calculateBMIMetric = (weightKg, heightCm) => {
  if (!weightKg || !heightCm || weightKg <= 0 || heightCm <= 0) {
    return null;
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  return Math.round(bmi * 10) / 10;
};

// Calculate BMI from imperial units (lb, in)
export const calculateBMIImperial = (weightLb, heightIn) => {
  if (!weightLb || !heightIn || weightLb <= 0 || heightIn <= 0) {
    return null;
  }

  const bmi = (weightLb / (heightIn * heightIn)) * 703;
  return Math.round(bmi * 10) / 10;
};

// Determine BMI category
export const getBMICategory = (bmi) => {
  if (!bmi || bmi < 0) return 'unknown';
  if (bmi < 18.5) return 'underweight';
  if (bmi < 25) return 'normal';
  if (bmi < 30) return 'overweight';
  return 'obese';
};

// Get detailed BMI category (for premium users)
export const getDetailedBMICategory = (bmi) => {
  if (!bmi || bmi < 0) return 'unknown';
  if (bmi < 16) return 'severely_underweight';
  if (bmi < 18.5) return 'underweight';
  if (bmi < 25) return 'normal';
  if (bmi < 30) return 'overweight';
  if (bmi < 35) return 'obese_class_1';
  if (bmi < 40) return 'obese_class_2';
  return 'obese_class_3';
};

// Calculate ideal weight range for a given height (metric)
export const calculateIdealWeightRangeMetric = (heightCm) => {
  if (!heightCm || heightCm <= 0) return null;

  const heightM = heightCm / 100;
  const minWeight = Math.round(18.5 * heightM * heightM * 10) / 10;
  const maxWeight = Math.round(24.9 * heightM * heightM * 10) / 10;

  return { min: minWeight, max: maxWeight };
};

// Calculate ideal weight range for a given height (imperial)
export const calculateIdealWeightRangeImperial = (heightIn) => {
  if (!heightIn || heightIn <= 0) return null;

  const minWeight = Math.round((18.5 * heightIn * heightIn) / 703 * 10) / 10;
  const maxWeight = Math.round((24.9 * heightIn * heightIn) / 703 * 10) / 10;

  return { min: minWeight, max: maxWeight };
};

// Convert kg to lb
export const kgToLb = (kg) => {
  return Math.round(kg * 2.20462 * 10) / 10;
};

// Convert lb to kg
export const lbToKg = (lb) => {
  return Math.round(lb / 2.20462 * 10) / 10;
};

// Convert cm to inches
export const cmToInches = (cm) => {
  return Math.round(cm / 2.54 * 10) / 10;
};

// Convert inches to cm
export const inchesToCm = (inches) => {
  return Math.round(inches * 2.54 * 10) / 10;
};

// Convert cm to feet and inches
export const cmToFeetInches = (cm) => {
  const totalInches = cm / 2.54;
  const feet = Math.floor(totalInches / 12);
  const inches = Math.round(totalInches % 12);
  return { feet, inches };
};

// Convert feet and inches to cm
export const feetInchesToCm = (feet, inches) => {
  const totalInches = feet * 12 + inches;
  return Math.round(totalInches * 2.54 * 10) / 10;
};

// Calculate BMI change percentage
export const calculateBMIChange = (currentBMI, previousBMI) => {
  if (!currentBMI || !previousBMI) return 0;

  const change = ((currentBMI - previousBMI) / previousBMI) * 100;
  return Math.round(change * 10) / 10;
};

// Calculate trend direction
export const getTrendDirection = (data) => {
  if (!data || data.length < 2) return 'stable';

  const recent = data.slice(-5);
  const sum = recent.reduce((acc, item, index) => {
    if (index === 0) return 0;
    return acc + (item.bmi - recent[index - 1].bmi);
  }, 0);

  if (sum > 1) return 'increasing';
  if (sum < -1) return 'decreasing';
  return 'stable';
};

// Calculate moving average
export const calculateMovingAverage = (data, period = 7) => {
  if (!data || data.length < period) return null;

  const recent = data.slice(-period);
  const sum = recent.reduce((acc, item) => acc + item.bmi, 0);
  return Math.round((sum / period) * 10) / 10;
};

// Simple linear regression for prediction
export const predictBMI = (data, daysAhead = 30) => {
  if (!data || data.length < 3) return null;

  // Simple linear regression
  const n = data.length;
  const xValues = data.map((_, index) => index);
  const yValues = data.map((item) => item.bmi);

  const sumX = xValues.reduce((a, b) => a + b, 0);
  const sumY = yValues.reduce((a, b) => a + b, 0);
  const sumXY = xValues.reduce((sum, x, i) => sum + x * yValues[i], 0);
  const sumX2 = xValues.reduce((sum, x) => sum + x * x, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  const predictedBMI = slope * (n + daysAhead) + intercept;

  return {
    bmi: Math.round(predictedBMI * 10) / 10,
    confidence: Math.min(100, Math.max(0, 100 - Math.abs(slope) * 20)),
  };
};

// Validate BMI value
export const isValidBMI = (bmi) => {
  return bmi && bmi > 10 && bmi < 100;
};

// Get health risk level based on BMI
export const getHealthRisk = (bmi) => {
  const category = getBMICategory(bmi);

  switch (category) {
    case 'underweight':
      return 'moderate';
    case 'normal':
      return 'low';
    case 'overweight':
      return 'moderate';
    case 'obese':
      return 'high';
    default:
      return 'unknown';
  }
};
