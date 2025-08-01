export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];
  
  if (password.length < 6) {
    errors.push('パスワードは6文字以上である必要があります');
  }
  
  if (password.length > 128) {
    errors.push('パスワードは128文字以下である必要があります');
  }
  
  if (!/[A-Za-z]/.test(password)) {
    errors.push('パスワードには英字を含めてください');
  }
  
  if (!/[0-9]/.test(password)) {
    errors.push('パスワードには数字を含めてください');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validateName = (name: string): boolean => {
  return name.trim().length >= 1 && name.trim().length <= 50;
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export const validateNumeric = (value: string): boolean => {
  return /^\d+$/.test(value);
};

export const validatePositiveNumber = (value: number): boolean => {
  return value > 0;
};

export const validateRange = (value: number, min: number, max: number): boolean => {
  return value >= min && value <= max;
};

export const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>]/g, '');
};

export const validateTaskTitle = (title: string): boolean => {
  const trimmed = title.trim();
  return trimmed.length >= 1 && trimmed.length <= 100;
};

export const validateTaskDescription = (description: string): boolean => {
  return description.trim().length <= 500;
};

export const validateGoals = (goals: string): boolean => {
  const trimmed = goals.trim();
  return trimmed.length >= 10 && trimmed.length <= 1000;
};

export const validateAvailableTime = (hours: number): boolean => {
  return hours >= 1 && hours <= 168; // 1 hour to 1 week
};

export const validateIncome = (income: number): boolean => {
  return income >= 0 && income <= 100000000; // Up to 100M yen
};