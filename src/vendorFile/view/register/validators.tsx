// validators.js

// Common weak passwords (you can expand this list or load from a file)
const commonPasswords = [
    '123456',
    'password',
    '12345678',
    'qwerty',
    '123456789',
    '12345',
    '1234567',
    'letmein',
    'football',
    'iloveyou',
    'admin',
    'welcome',
    'monkey',
    'abc123',
    'login',
  ];
  
  /**
   * Password validator: returns error string on first failure, or null if valid.
   */
  export const validatePassword = (password) => {
    if (!password) return 'Password is required.';
    if (password.length < 8) return 'Password must be at least 8 characters.';
    if (!/[A-Z]/.test(password)) return 'Password must include at least one uppercase letter.';
    if (!/[a-z]/.test(password)) return 'Password must include at least one lowercase letter.';
    if (!/[0-9]/.test(password)) return 'Password must include at least one number.';
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password))
      return 'Password must include at least one special character.';
    if (commonPasswords.includes(password.toLowerCase())) {
      return 'Password is too common. Please choose a more secure one.';
    }
    return null;
  };
  
  export const isEmpty = (str) => !str || str.trim() === '';
  
  export const isValidEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };
  
  export const isValidMobile = (mobile) => {
    const cleaned = (mobile || '').replace(/[\s-]/g, '');
    const re = /^\+?\d{7,15}$/;
    return re.test(cleaned);
  };
  
  /**
   * SIRET validation: 14 digits, Luhn algorithm.
   */
  export const isValidSIRET = (siret) => {
    const digits = (siret || '').replace(/\s+/g, '');
    if (!/^\d{14}$/.test(digits)) return false;
  
    let sum = 0;
    for (let i = 0; i < 14; i++) {
      let digit = parseInt(digits[i], 10);
      const positionFromRight = 13 - i;
      if (positionFromRight % 2 === 1) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
    }
    return sum % 10 === 0;
  };
  
  export const isValidLatitude = (lat) => {
    const n = parseFloat(lat);
    return !isNaN(n) && n >= -90 && n <= 90;
  };
  
  export const isValidLongitude = (lng) => {
    const n = parseFloat(lng);
    return !isNaN(n) && n >= -180 && n <= 180;
  };
  