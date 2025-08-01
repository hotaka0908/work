import {
  formatDate,
  formatDateShort,
  formatTime,
  getRelativeDate,
  isToday,
  isTomorrow,
  isOverdue,
  getWeekStart,
  getWeekEnd,
  addDays,
  getDayOfWeek
} from '../../utils/dateUtils';

describe('dateUtils', () => {
  const testDate = new Date('2023-12-15T10:30:00');
  const today = new Date();

  describe('formatDate', () => {
    it('should format date in Japanese long format', () => {
      const result = formatDate(testDate);
      expect(result).toBe('2023年12月15日');
    });
  });

  describe('formatDateShort', () => {
    it('should format date in short format', () => {
      const result = formatDateShort(testDate);
      expect(result).toBe('12/15');
    });
  });

  describe('formatTime', () => {
    it('should format time in Japanese format', () => {
      const result = formatTime(testDate);
      expect(result).toBe('10:30');
    });
  });

  describe('getRelativeDate', () => {
    beforeEach(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2023-12-15T12:00:00'));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('should return "今日" for today', () => {
      const today = new Date('2023-12-15T08:00:00');
      expect(getRelativeDate(today)).toBe('今日');
    });

    it('should return "昨日" for yesterday', () => {
      const yesterday = new Date('2023-12-14T08:00:00');
      expect(getRelativeDate(yesterday)).toBe('昨日');
    });

    it('should return days ago for recent dates', () => {
      const threeDaysAgo = new Date('2023-12-12T08:00:00');
      expect(getRelativeDate(threeDaysAgo)).toBe('3日前');
    });
  });

  describe('isToday', () => {
    it('should return true for today', () => {
      const now = new Date();
      expect(isToday(now)).toBe(true);
    });

    it('should return false for other days', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      expect(isToday(yesterday)).toBe(false);
    });
  });

  describe('isTomorrow', () => {
    it('should return true for tomorrow', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      expect(isTomorrow(tomorrow)).toBe(true);
    });

    it('should return false for other days', () => {
      const today = new Date();
      expect(isTomorrow(today)).toBe(false);
    });
  });

  describe('isOverdue', () => {
    it('should return true for past dates', () => {
      const pastDate = new Date(Date.now() - 24 * 60 * 60 * 1000);
      expect(isOverdue(pastDate)).toBe(true);
    });

    it('should return false for future dates', () => {
      const futureDate = new Date(Date.now() + 24 * 60 * 60 * 1000);
      expect(isOverdue(futureDate)).toBe(false);
    });
  });

  describe('addDays', () => {
    it('should add days correctly', () => {
      const result = addDays(testDate, 5);
      expect(result.getDate()).toBe(20);
    });

    it('should subtract days correctly', () => {
      const result = addDays(testDate, -5);
      expect(result.getDate()).toBe(10);
    });
  });

  describe('getDayOfWeek', () => {
    it('should return correct day of week in Japanese', () => {
      // Friday
      const friday = new Date('2023-12-15');
      expect(getDayOfWeek(friday)).toBe('金');
    });
  });

  describe('getWeekStart', () => {
    it('should return start of week (Sunday)', () => {
      const result = getWeekStart(testDate);
      expect(result.getDay()).toBe(0); // Sunday
      expect(result.getHours()).toBe(0);
      expect(result.getMinutes()).toBe(0);
    });
  });

  describe('getWeekEnd', () => {
    it('should return end of week (Saturday)', () => {
      const result = getWeekEnd(testDate);
      expect(result.getDay()).toBe(6); // Saturday
      expect(result.getHours()).toBe(23);
      expect(result.getMinutes()).toBe(59);
    });
  });
});