export const validators = {
  required: (value) => {
    if (value === undefined || value === null || value === '') return 'This field is required';
    return true;
  },

  email: (value) => {
    if (!value) return true;
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value) || 'Enter a valid email address';
  },

  phone: (value) => {
    if (!value) return true;
    const pattern = /^[6-9]\d{9}$/;
    return pattern.test(value) || 'Enter a valid 10-digit Indian phone number';
  },

  password: (value) => {
    if (!value) return 'Password is required';
    if (value.length < 8) return 'Password must be at least 8 characters';
    if (!/[A-Z]/.test(value)) return 'Password must contain at least one uppercase letter';
    if (!/[0-9]/.test(value)) return 'Password must contain at least one number';
    return true;
  },

  cgpa: (value) => {
    if (!value) return true;
    const num = parseFloat(value);
    if (isNaN(num) || num < 0 || num > 10) return 'CGPA must be between 0 and 10';
    return true;
  },

  url: (value) => {
    if (!value) return true;
    try {
      new URL(value);
      return true;
    } catch {
      return 'Enter a valid URL';
    }
  },

  minLength: (min) => (value) => {
    if (!value) return true;
    return value.length >= min || `Must be at least ${min} characters`;
  },

  maxLength: (max) => (value) => {
    if (!value) return true;
    return value.length <= max || `Must be at most ${max} characters`;
  },

  positiveNumber: (value) => {
    if (!value) return true;
    return Number(value) > 0 || 'Must be a positive number';
  },

  confirmPassword: (password) => (value) => {
    return value === password || 'Passwords do not match';
  },
};
