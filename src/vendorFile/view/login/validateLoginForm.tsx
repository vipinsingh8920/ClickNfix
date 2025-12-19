// utils/validation.js

export const validateEmail = (email:any) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) return 'Email is required.';
    if (!regex.test(email)) return 'Please enter a valid email address.';
    return null;
  };

  
  