/**
 * Validation Utilities
 */

// Validate height (metric - cm)
export const validateHeightMetric = (heightCm) => {
  if (!heightCm || isNaN(heightCm)) {
    return { valid: false, error: 'Please enter a valid height' };
  }

  if (heightCm < 100 || heightCm > 250) {
    return { valid: false, error: 'Height must be between 100-250 cm' };
  }

  return { valid: true, error: null };
};

// Validate height (imperial - feet and inches)
export const validateHeightImperial = (feet, inches) => {
  if (!feet || !inches || isNaN(feet) || isNaN(inches)) {
    return { valid: false, error: 'Please enter a valid height' };
  }

  if (feet < 3 || feet > 8) {
    return { valid: false, error: 'Height must be between 3-8 feet' };
  }

  if (inches < 0 || inches > 11) {
    return { valid: false, error: 'Inches must be between 0-11' };
  }

  return { valid: true, error: null };
};

// Validate weight (kg)
export const validateWeightKg = (weightKg) => {
  if (!weightKg || isNaN(weightKg)) {
    return { valid: false, error: 'Please enter a valid weight' };
  }

  if (weightKg < 30 || weightKg > 300) {
    return { valid: false, error: 'Weight must be between 30-300 kg' };
  }

  return { valid: true, error: null };
};

// Validate weight (lb)
export const validateWeightLb = (weightLb) => {
  if (!weightLb || isNaN(weightLb)) {
    return { valid: false, error: 'Please enter a valid weight' };
  }

  if (weightLb < 66 || weightLb > 660) {
    return { valid: false, error: 'Weight must be between 66-660 lb' };
  }

  return { valid: true, error: null };
};

// Validate age
export const validateAge = (age) => {
  if (!age || isNaN(age)) {
    return { valid: true, error: null }; // Age is optional
  }

  if (age < 5 || age > 120) {
    return { valid: false, error: 'Age must be between 5-120 years' };
  }

  return { valid: true, error: null };
};

// Validate BMI inputs (comprehensive)
export const validateBMIInputs = (height, weight, unit = 'metric') => {
  const errors = {};

  if (unit === 'metric') {
    const heightValidation = validateHeightMetric(height);
    const weightValidation = validateWeightKg(weight);

    if (!heightValidation.valid) {
      errors.height = heightValidation.error;
    }

    if (!weightValidation.valid) {
      errors.weight = weightValidation.error;
    }
  } else {
    // Imperial validation would go here
    const weightValidation = validateWeightLb(weight);

    if (!weightValidation.valid) {
      errors.weight = weightValidation.error;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

// Check if BMI value is extreme
export const isExtremeBMI = (bmi) => {
  return bmi < 15 || bmi > 40;
};

// Validate email (for premium features)
export const validateEmail = (email) => {
  if (!email) {
    return { valid: false, error: 'Email is required' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Please enter a valid email address' };
  }

  return { valid: true, error: null };
};

// Validate name
export const validateName = (name) => {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: 'Name is required' };
  }

  if (name.length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters' };
  }

  if (name.length > 50) {
    return { valid: false, error: 'Name must be less than 50 characters' };
  }

  return { valid: true, error: null };
};

// Check if value is numeric
export const isNumeric = (value) => {
  return !isNaN(parseFloat(value)) && isFinite(value);
};

// Sanitize numeric input
export const sanitizeNumericInput = (value) => {
  if (!value) return '';
  // Remove non-numeric characters except decimal point
  return value.toString().replace(/[^0-9.]/g, '');
};
