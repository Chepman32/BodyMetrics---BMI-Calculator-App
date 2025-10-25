export const LightColors = {
  primary: '#6C63FF',
  secondary: '#4ECDC4',
  success: '#2ECC71',
  warning: '#F39C12',
  danger: '#E74C3C',
  background: '#FFFFFF',
  surface: '#F8F9FA',
  textPrimary: '#2C3E50',
  textSecondary: '#7F8C8D',
  border: '#E1E8ED',

  // BMI Categories
  underweight: '#3498DB',
  normal: '#2ECC71',
  overweight: '#F39C12',
  obese: '#E74C3C',
};

export const DarkColors = {
  primary: '#8B7FFF',
  secondary: '#6EDCD4',
  success: '#3EDD81',
  warning: '#FDB42F',
  danger: '#FF6B6B',
  background: '#0F0F0F',
  surface: '#1A1A1A',
  textPrimary: '#ECEFF1',
  textSecondary: '#B0BEC5',
  border: '#2C2C2C',

  // BMI Categories
  underweight: '#5DADE2',
  normal: '#3EDD81',
  overweight: '#FDB42F',
  obese: '#FF6B6B',
};

export const getBMICategoryColor = (category, isDark = false) => {
  const colors = isDark ? DarkColors : LightColors;

  switch (category.toLowerCase()) {
    case 'underweight':
      return colors.underweight;
    case 'normal':
      return colors.normal;
    case 'overweight':
      return colors.overweight;
    case 'obese':
      return colors.obese;
    default:
      return colors.textSecondary;
  }
};
