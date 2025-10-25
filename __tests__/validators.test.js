import {
  validateHeightMetric,
  validateHeightImperial,
  validateWeightKg,
  validateWeightLb,
  validateAge,
  validateBMIInputs,
  isExtremeBMI,
  validateEmail,
  validateName,
  isNumeric,
  sanitizeNumericInput,
} from '../src/utils/validators';

describe('Height Validation', () => {
  describe('validateHeightMetric', () => {
    test('validates correct height', () => {
      const result = validateHeightMetric(175);
      expect(result.valid).toBe(true);
      expect(result.error).toBeNull();
    });

    test('rejects height below minimum', () => {
      const result = validateHeightMetric(50);
      expect(result.valid).toBe(false);
      expect(result.error).toBeDefined();
    });

    test('rejects height above maximum', () => {
      const result = validateHeightMetric(300);
      expect(result.valid).toBe(false);
      expect(result.error).toBeDefined();
    });

    test('rejects invalid input', () => {
      const result = validateHeightMetric('abc');
      expect(result.valid).toBe(false);
    });
  });

  describe('validateHeightImperial', () => {
    test('validates correct height', () => {
      const result = validateHeightImperial(5, 9);
      expect(result.valid).toBe(true);
      expect(result.error).toBeNull();
    });

    test('rejects invalid feet', () => {
      const result = validateHeightImperial(10, 0);
      expect(result.valid).toBe(false);
    });

    test('rejects invalid inches', () => {
      const result = validateHeightImperial(5, 15);
      expect(result.valid).toBe(false);
    });
  });
});

describe('Weight Validation', () => {
  describe('validateWeightKg', () => {
    test('validates correct weight', () => {
      const result = validateWeightKg(70);
      expect(result.valid).toBe(true);
      expect(result.error).toBeNull();
    });

    test('rejects weight below minimum', () => {
      const result = validateWeightKg(20);
      expect(result.valid).toBe(false);
    });

    test('rejects weight above maximum', () => {
      const result = validateWeightKg(400);
      expect(result.valid).toBe(false);
    });
  });

  describe('validateWeightLb', () => {
    test('validates correct weight', () => {
      const result = validateWeightLb(154);
      expect(result.valid).toBe(true);
    });

    test('rejects invalid weight', () => {
      const result = validateWeightLb(50);
      expect(result.valid).toBe(false);
    });
  });
});

describe('validateBMIInputs', () => {
  test('validates correct inputs', () => {
    const result = validateBMIInputs(175, 70, 'metric');
    expect(result.valid).toBe(true);
    expect(Object.keys(result.errors).length).toBe(0);
  });

  test('returns multiple errors for invalid inputs', () => {
    const result = validateBMIInputs(50, 20, 'metric');
    expect(result.valid).toBe(false);
    expect(result.errors.height).toBeDefined();
    expect(result.errors.weight).toBeDefined();
  });
});

describe('BMI Validation', () => {
  describe('isExtremeBMI', () => {
    test('identifies extreme BMI values', () => {
      expect(isExtremeBMI(14)).toBe(true);
      expect(isExtremeBMI(45)).toBe(true);
    });

    test('accepts normal BMI values', () => {
      expect(isExtremeBMI(22)).toBe(false);
      expect(isExtremeBMI(28)).toBe(false);
    });
  });
});

describe('Other Validators', () => {
  describe('validateEmail', () => {
    test('validates correct email', () => {
      const result = validateEmail('test@example.com');
      expect(result.valid).toBe(true);
    });

    test('rejects invalid email', () => {
      expect(validateEmail('invalid').valid).toBe(false);
      expect(validateEmail('test@').valid).toBe(false);
      expect(validateEmail('@example.com').valid).toBe(false);
    });
  });

  describe('validateName', () => {
    test('validates correct name', () => {
      const result = validateName('John Doe');
      expect(result.valid).toBe(true);
    });

    test('rejects too short name', () => {
      const result = validateName('J');
      expect(result.valid).toBe(false);
    });

    test('rejects empty name', () => {
      const result = validateName('');
      expect(result.valid).toBe(false);
    });
  });

  describe('isNumeric', () => {
    test('identifies numeric values', () => {
      expect(isNumeric(123)).toBe(true);
      expect(isNumeric('123')).toBe(true);
      expect(isNumeric(12.34)).toBe(true);
    });

    test('rejects non-numeric values', () => {
      expect(isNumeric('abc')).toBe(false);
      expect(isNumeric(null)).toBe(false);
    });
  });

  describe('sanitizeNumericInput', () => {
    test('removes non-numeric characters', () => {
      expect(sanitizeNumericInput('123abc')).toBe('123');
      expect(sanitizeNumericInput('12.34')).toBe('12.34');
      expect(sanitizeNumericInput('$100')).toBe('100');
    });

    test('handles empty input', () => {
      expect(sanitizeNumericInput('')).toBe('');
      expect(sanitizeNumericInput(null)).toBe('');
    });
  });
});
