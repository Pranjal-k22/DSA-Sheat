const { AuthorizationError } = require('../errors/AppError');

const adminAuth = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return next(new AuthorizationError('Admin privilege required to perform this action'));
  }
  next();
};

module.exports = adminAuth;
