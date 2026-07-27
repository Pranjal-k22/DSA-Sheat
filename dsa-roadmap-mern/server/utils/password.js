const bcrypt = require('bcryptjs');

const hashPassword = async (password) => {
  if (!password) return '';
  const salt = await bcrypt.genSalt(12);
  return await bcrypt.hash(password, salt);
};

const comparePassword = async (enteredPassword, hashedPassword) => {
  if (!enteredPassword || !hashedPassword) return false;
  return await bcrypt.compare(enteredPassword, hashedPassword);
};

const checkPasswordStrength = (password) => {
  if (!password || typeof password !== 'string') {
    return { isStrong: false, score: 0, feedback: 'Password is required' };
  }

  let score = 0;
  const feedback = [];

  if (password.length >= 8) score++;
  else feedback.push('Must be at least 8 characters long');

  if (/[A-Z]/.test(password)) score++;
  else feedback.push('Must contain at least 1 uppercase letter');

  if (/[a-z]/.test(password)) score++;
  else feedback.push('Must contain at least 1 lowercase letter');

  if (/\d/.test(password)) score++;
  else feedback.push('Must contain at least 1 number');

  if (/[@$!%*?&_\-#^()+=~`<>,.:;/{}\\|]/.test(password)) score++;
  else feedback.push('Must contain at least 1 special character');

  return {
    isStrong: score === 5,
    score,
    feedback
  };
};

module.exports = {
  hashPassword,
  comparePassword,
  checkPasswordStrength
};
