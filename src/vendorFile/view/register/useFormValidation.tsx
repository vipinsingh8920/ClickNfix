import {
  isValidEmail,
  isValidMobile,
  isValidLatitude,
  isValidLongitude,
  validatePassword,
} from './validators';

export const validateAll = ({
  name,
  email,
  mobile,
  password,
  confirmPassword,
  enterpriseName,
  siretNumber,
  location,
}: any) => {
  const errors: Record<string, string> = {};

  if (!enterpriseName || enterpriseName.trim() === '')
    errors.enterpriseName = 'Enterprise name is required.';

  if (!siretNumber || siretNumber.trim() === '')
    errors.siretNumber = 'SIRET number is required.';

  if (!name || name.trim() === '') errors.name = 'Name is required.';

  if (!email || email.trim() === '') errors.email = 'Email is required.';
  else if (!isValidEmail(email)) errors.email = 'Email format is invalid.';

  // ✅ Mobile number validation (added length condition)
  if (!mobile || mobile.trim() === '') {
    errors.mobile = 'Mobile number is required.';
  } else if (!isValidMobile(mobile)) {
    errors.mobile = 'Mobile number format is invalid.';
  } else if (mobile.trim().length !== 10) {
    errors.mobile = 'Mobile number must be exactly 10 digits.';
  }

  const pwdError = validatePassword(password);
  if (pwdError) errors.password = pwdError;

  if (!confirmPassword || confirmPassword.trim() === '')
    errors.confirmPassword = 'Please confirm your password.';
  else if (password !== confirmPassword)
    errors.confirmPassword = 'Passwords do not match.';

  if (!location || typeof location !== 'object') {
    errors.location = 'Location is required.';
  } else {
    if (!location.country || location.country.trim() === '')
      errors.country = 'Country is required.';
    if (!location.state || location.state.trim() === '')
      errors.state = 'State is required.';
    if (!location.city || location.city.trim() === '')
      errors.city = 'City is required.';

    if (location.latitude == null || location.latitude === '')
      errors.latitude = 'Latitude is required.';
    else if (!isValidLatitude(location.latitude))
      errors.latitude = 'Latitude is invalid.';

    if (location.longitude == null || location.longitude === '')
      errors.longitude = 'Longitude is required.';
    else if (!isValidLongitude(location.longitude))
      errors.longitude = 'Longitude is invalid.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};
