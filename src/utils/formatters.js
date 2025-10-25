import { format, formatDistance, formatDistanceToNow } from 'date-fns';

/**
 * Formatting Utilities
 */

// Format BMI value
export const formatBMI = (bmi) => {
  if (!bmi) return '--';
  return bmi.toFixed(1);
};

// Format weight (with unit)
export const formatWeight = (weight, unit = 'kg') => {
  if (!weight) return '--';
  return `${weight.toFixed(1)} ${unit}`;
};

// Format height (metric)
export const formatHeightMetric = (heightCm) => {
  if (!heightCm) return '--';
  return `${heightCm.toFixed(0)} cm`;
};

// Format height (imperial)
export const formatHeightImperial = (feet, inches) => {
  if (!feet && !inches) return '--';
  return `${feet}' ${inches}"`;
};

// Format date
export const formatDate = (date, formatString = 'MMM d, yyyy') => {
  if (!date) return '--';
  return format(new Date(date), formatString);
};

// Format time
export const formatTime = (date) => {
  if (!date) return '--';
  return format(new Date(date), 'h:mm a');
};

// Format date and time
export const formatDateTime = (date) => {
  if (!date) return '--';
  return format(new Date(date), 'MMM d, yyyy • h:mm a');
};

// Format relative time (e.g., "2 hours ago")
export const formatRelativeTime = (date) => {
  if (!date) return '--';
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

// Format BMI change with sign
export const formatBMIChange = (change) => {
  if (!change || change === 0) return '0%';
  const sign = change > 0 ? '+' : '';
  return `${sign}${change.toFixed(1)}%`;
};

// Format category name
export const formatCategoryName = (category) => {
  if (!category) return 'Unknown';

  const categoryNames = {
    underweight: 'Underweight',
    normal: 'Normal Weight',
    overweight: 'Overweight',
    obese: 'Obese',
    severely_underweight: 'Severely Underweight',
    obese_class_1: 'Obese (Class I)',
    obese_class_2: 'Obese (Class II)',
    obese_class_3: 'Obese (Class III)',
  };

  return categoryNames[category] || 'Unknown';
};

// Format number with commas
export const formatNumber = (num) => {
  if (!num) return '0';
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

// Format percentage
export const formatPercentage = (value, decimals = 0) => {
  if (!value && value !== 0) return '--';
  return `${value.toFixed(decimals)}%`;
};

// Format confidence level
export const formatConfidence = (confidence) => {
  if (!confidence) return 'Unknown';
  if (confidence >= 80) return 'High';
  if (confidence >= 60) return 'Medium';
  return 'Low';
};

// Format streak (days)
export const formatStreak = (days) => {
  if (!days || days === 0) return 'No streak';
  if (days === 1) return '1 day';
  return `${days} days`;
};

// Format count
export const formatCount = (count, singular, plural) => {
  if (!count || count === 0) return `No ${plural}`;
  if (count === 1) return `1 ${singular}`;
  return `${count} ${plural}`;
};

// Truncate text
export const truncateText = (text, maxLength = 50) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};
