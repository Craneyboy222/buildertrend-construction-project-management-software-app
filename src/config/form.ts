/* Form configuration */

export const FORM_CONFIG = {
  validation: {
    emailRegex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, // Regex for email validation
    passwordMinLength: 8, // Minimum length for passwords
    passwordMaxLength: 32, // Maximum length for passwords
  },
  errorMessages: {
    requiredField: 'This field is required.',
    invalidEmail: 'Please enter a valid email address.',
    passwordTooShort: 'Password must be at least 8 characters long.',
    passwordTooLong: 'Password must not exceed 32 characters.'
  }
};
