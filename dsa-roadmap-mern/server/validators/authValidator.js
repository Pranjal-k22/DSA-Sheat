/**
 * Auth Input Validator Module
 * Enforces strict validation rules for password strength, usernames, emails, and payload structures.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[a-zA-Z0-9_-]{3,30}$/;

// Password criteria: min 8 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special character
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_\-#^()+=~`<>,.:;/{}\\|])[A-Za-z\d@$!%*?&_\-#^()+=~`<>,.:;/{}\\|]{8,100}$/;

const validateRegistration = (data) => {
  const errors = [];
  const { name, username, email, password } = data || {};

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long');
  }

  if (!username || !USERNAME_REGEX.test(username.trim())) {
    errors.push('Username must be 3-30 characters and contain only letters, numbers, underscores, or hyphens');
  }

  if (!email || !EMAIL_REGEX.test(email.trim().toLowerCase())) {
    errors.push('Please provide a valid email address');
  }

  if (!password || !PASSWORD_REGEX.test(password)) {
    errors.push('Password must be at least 8 characters long and contain uppercase, lowercase, number, and special character');
  }

  return { isValid: errors.length === 0, errors };
};

const validateLogin = (data) => {
  const errors = [];
  const { username, password } = data || {};

  if (!username || typeof username !== 'string' || !username.trim()) {
    errors.push('Username or email is required');
  }

  if (!password || typeof password !== 'string' || !password) {
    errors.push('Password is required');
  }

  return { isValid: errors.length === 0, errors };
};

const validatePasswordReset = (data) => {
  const errors = [];
  const { token, newPassword } = data || {};

  if (!token || typeof token !== 'string') {
    errors.push('Reset token is required');
  }

  if (!newPassword || !PASSWORD_REGEX.test(newPassword)) {
    errors.push('New password must be at least 8 characters long and contain uppercase, lowercase, number, and special character');
  }

  return { isValid: errors.length === 0, errors };
};

module.exports = {
  EMAIL_REGEX,
  USERNAME_REGEX,
  PASSWORD_REGEX,
  validateRegistration,
  validateLogin,
  validatePasswordReset
};
