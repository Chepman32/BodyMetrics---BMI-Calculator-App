import {
  calculateBMIMetric,
  calculateBMIImperial,
  getBMICategory,
  calculateIdealWeightRangeMetric,
  kgToLb,
  lbToKg,
  cmToInches,
  inchesToCm,
  cmToFeetInches,
  feetInchesToCm,
  calculateBMIChange,
  getTrendDirection,
  calculateMovingAverage,
} from '../src/utils/calculations';

describe('BMI Calculations', () => {
  describe('calculateBMIMetric', () => {
    test('calculates BMI correctly for metric units', () => {
      expect(calculateBMIMetric(70, 175)).toBe(22.9);
      expect(calculateBMIMetric(80, 180)).toBe(24.7);
      expect(calculateBMIMetric(60, 165)).toBe(22.0);
    });

    test('returns null for invalid inputs', () => {
      expect(calculateBMIMetric(0, 175)).toBeNull();
      expect(calculateBMIMetric(70, 0)).toBeNull();
      expect(calculateBMIMetric(-70, 175)).toBeNull();
    });
  });

  describe('calculateBMIImperial', () => {
    test('calculates BMI correctly for imperial units', () => {
      expect(calculateBMIImperial(154, 69)).toBe(22.7);
      expect(calculateBMIImperial(176, 71)).toBe(24.5);
    });

    test('returns null for invalid inputs', () => {
      expect(calculateBMIImperial(0, 69)).toBeNull();
      expect(calculateBMIImperial(154, 0)).toBeNull();
    });
  });

  describe('getBMICategory', () => {
    test('correctly categorizes BMI values', () => {
      expect(getBMICategory(17)).toBe('underweight');
      expect(getBMICategory(22)).toBe('normal');
      expect(getBMICategory(27)).toBe('overweight');
      expect(getBMICategory(32)).toBe('obese');
    });

    test('handles boundary values', () => {
      expect(getBMICategory(18.5)).toBe('normal');
      expect(getBMICategory(25)).toBe('overweight');
      expect(getBMICategory(30)).toBe('obese');
    });
  });

  describe('calculateIdealWeightRangeMetric', () => {
    test('calculates ideal weight range correctly', () => {
      const range = calculateIdealWeightRangeMetric(175);
      expect(range.min).toBeCloseTo(56.6, 1);
      expect(range.max).toBeCloseTo(76.3, 1);
    });

    test('returns null for invalid height', () => {
      expect(calculateIdealWeightRangeMetric(0)).toBeNull();
      expect(calculateIdealWeightRangeMetric(-175)).toBeNull();
    });
  });
});

describe('Unit Conversions', () => {
  describe('Weight conversions', () => {
    test('converts kg to lb correctly', () => {
      expect(kgToLb(70)).toBeCloseTo(154.3, 1);
      expect(kgToLb(100)).toBeCloseTo(220.5, 1);
    });

    test('converts lb to kg correctly', () => {
      expect(lbToKg(154)).toBeCloseTo(69.9, 1);
      expect(lbToKg(220)).toBeCloseTo(99.8, 1);
    });
  });

  describe('Height conversions', () => {
    test('converts cm to inches correctly', () => {
      expect(cmToInches(175)).toBeCloseTo(68.9, 1);
      expect(cmToInches(180)).toBeCloseTo(70.9, 1);
    });

    test('converts inches to cm correctly', () => {
      expect(inchesToCm(69)).toBeCloseTo(175.3, 1);
      expect(inchesToCm(71)).toBeCloseTo(180.3, 1);
    });

    test('converts cm to feet and inches correctly', () => {
      const result = cmToFeetInches(175);
      expect(result.feet).toBe(5);
      expect(result.inches).toBe(9);
    });

    test('converts feet and inches to cm correctly', () => {
      expect(feetInchesToCm(5, 9)).toBeCloseTo(175.3, 1);
      expect(feetInchesToCm(6, 0)).toBeCloseTo(182.9, 1);
    });
  });
});

describe('Analytics Functions', () => {
  describe('calculateBMIChange', () => {
    test('calculates percentage change correctly', () => {
      expect(calculateBMIChange(25, 24)).toBeCloseTo(4.2, 1);
      expect(calculateBMIChange(24, 25)).toBeCloseTo(-4.0, 1);
    });

    test('returns 0 for invalid inputs', () => {
      expect(calculateBMIChange(null, 24)).toBe(0);
      expect(calculateBMIChange(25, null)).toBe(0);
    });
  });

  describe('getTrendDirection', () => {
    test('detects increasing trend', () => {
      const data = [
        { bmi: 20 },
        { bmi: 21 },
        { bmi: 22 },
        { bmi: 23 },
        { bmi: 24 },
      ];
      expect(getTrendDirection(data)).toBe('increasing');
    });

    test('detects decreasing trend', () => {
      const data = [
        { bmi: 24 },
        { bmi: 23 },
        { bmi: 22 },
        { bmi: 21 },
        { bmi: 20 },
      ];
      expect(getTrendDirection(data)).toBe('decreasing');
    });

    test('detects stable trend', () => {
      const data = [
        { bmi: 22 },
        { bmi: 22.1 },
        { bmi: 22 },
        { bmi: 22.2 },
        { bmi: 22 },
      ];
      expect(getTrendDirection(data)).toBe('stable');
    });

    test('returns stable for insufficient data', () => {
      expect(getTrendDirection([{ bmi: 22 }])).toBe('stable');
      expect(getTrendDirection([])).toBe('stable');
    });
  });

  describe('calculateMovingAverage', () => {
    test('calculates 7-day moving average correctly', () => {
      const data = [
        { bmi: 20 },
        { bmi: 21 },
        { bmi: 22 },
        { bmi: 23 },
        { bmi: 24 },
        { bmi: 25 },
        { bmi: 26 },
      ];
      expect(calculateMovingAverage(data, 7)).toBeCloseTo(23.0, 1);
    });

    test('returns null for insufficient data', () => {
      const data = [{ bmi: 20 }, { bmi: 21 }];
      expect(calculateMovingAverage(data, 7)).toBeNull();
    });
  });
});
