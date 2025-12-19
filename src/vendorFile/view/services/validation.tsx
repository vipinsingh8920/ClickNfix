import { showError } from "../../utils/Message";

type ValidationRule = {
  field: string;
  value: any;
  message: string;
};

export const validateForm = (rules: ValidationRule[]): boolean => {
  for (let rule of rules) {
    if (
      rule.value === null ||
      rule.value === undefined ||
      rule.value === '' ||
      (Array.isArray(rule.value) && rule.value.length === 0)
    ) {
       showError(rule.message);
      return false; // Stop on first error
    }
  }
  return true; // All validations passed
};
