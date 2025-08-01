import {
  validateEmail,
  validatePassword,
  validateName,
  validateRequired,
  validateNumeric,
  validatePositiveNumber,
  validateRange,
  sanitizeInput,
  validateTaskTitle,
  validateTaskDescription,
  validateGoals,
  validateAvailableTime,
  validateIncome
} from '../../utils/validation';

describe('validation utilities', () => {
  describe('validateEmail', () => {
    it('should return true for valid emails', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user+tag@domain.co.jp')).toBe(true);
    });

    it('should return false for invalid emails', () => {
      expect(validateEmail('invalid-email')).toBe(false);
      expect(validateEmail('test@')).toBe(false);
      expect(validateEmail('@example.com')).toBe(false);
      expect(validateEmail('')).toBe(false);
    });
  });

  describe('validatePassword', () => {
    it('should return valid for strong passwords', () => {
      const result = validatePassword('password123');
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should return invalid for weak passwords', () => {
      const result = validatePassword('123');
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it('should require minimum length', () => {
      const result = validatePassword('abc');
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('パスワードは6文字以上である必要があります');
    });

    it('should require letters', () => {
      const result = validatePassword('123456');
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('パスワードには英字を含めてください');
    });

    it('should require numbers', () => {
      const result = validatePassword('abcdef');
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('パスワードには数字を含めてください');
    });
  });

  describe('validateName', () => {
    it('should return true for valid names', () => {
      expect(validateName('山田太郎')).toBe(true);
      expect(validateName('A')).toBe(true);
    });

    it('should return false for invalid names', () => {
      expect(validateName('')).toBe(false);
      expect(validateName('   ')).toBe(false);
      expect(validateName('a'.repeat(51))).toBe(false);
    });
  });

  describe('validateRequired', () => {
    it('should return true for non-empty strings', () => {
      expect(validateRequired('test')).toBe(true);
      expect(validateRequired('  test  ')).toBe(true);
    });

    it('should return false for empty strings', () => {
      expect(validateRequired('')).toBe(false);
      expect(validateRequired('   ')).toBe(false);
    });
  });

  describe('validateNumeric', () => {
    it('should return true for numeric strings', () => {
      expect(validateNumeric('123')).toBe(true);
      expect(validateNumeric('0')).toBe(true);
    });

    it('should return false for non-numeric strings', () => {
      expect(validateNumeric('abc')).toBe(false);
      expect(validateNumeric('12.3')).toBe(false);
      expect(validateNumeric('')).toBe(false);
    });
  });

  describe('validatePositiveNumber', () => {
    it('should return true for positive numbers', () => {
      expect(validatePositiveNumber(1)).toBe(true);
      expect(validatePositiveNumber(100.5)).toBe(true);
    });

    it('should return false for non-positive numbers', () => {
      expect(validatePositiveNumber(0)).toBe(false);
      expect(validatePositiveNumber(-1)).toBe(false);
    });
  });

  describe('validateRange', () => {
    it('should return true for numbers within range', () => {
      expect(validateRange(5, 1, 10)).toBe(true);
      expect(validateRange(1, 1, 10)).toBe(true);
      expect(validateRange(10, 1, 10)).toBe(true);
    });

    it('should return false for numbers outside range', () => {
      expect(validateRange(0, 1, 10)).toBe(false);
      expect(validateRange(11, 1, 10)).toBe(false);
    });
  });

  describe('sanitizeInput', () => {
    it('should trim whitespace', () => {
      expect(sanitizeInput('  test  ')).toBe('test');
    });

    it('should remove dangerous characters', () => {
      expect(sanitizeInput('<script>alert("xss")</script>')).toBe('scriptalert("xss")/script');
    });
  });

  describe('validateTaskTitle', () => {
    it('should return true for valid task titles', () => {
      expect(validateTaskTitle('タスクのタイトル')).toBe(true);
      expect(validateTaskTitle('A')).toBe(true);
    });

    it('should return false for invalid task titles', () => {
      expect(validateTaskTitle('')).toBe(false);
      expect(validateTaskTitle('a'.repeat(101))).toBe(false);
    });
  });

  describe('validateAvailableTime', () => {
    it('should return true for valid hours', () => {
      expect(validateAvailableTime(10)).toBe(true);
      expect(validateAvailableTime(1)).toBe(true);
      expect(validateAvailableTime(168)).toBe(true);
    });

    it('should return false for invalid hours', () => {
      expect(validateAvailableTime(0)).toBe(false);
      expect(validateAvailableTime(169)).toBe(false);
      expect(validateAvailableTime(-1)).toBe(false);
    });
  });

  describe('validateIncome', () => {
    it('should return true for valid income amounts', () => {
      expect(validateIncome(0)).toBe(true);
      expect(validateIncome(50000)).toBe(true);
      expect(validateIncome(1000000)).toBe(true);
    });

    it('should return false for invalid income amounts', () => {
      expect(validateIncome(-1)).toBe(false);
      expect(validateIncome(100000001)).toBe(false);
    });
  });
});