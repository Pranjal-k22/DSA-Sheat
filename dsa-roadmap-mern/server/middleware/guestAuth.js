const { AuthorizationError } = require('../errors/AppError');

const guestAuth = (req, res, next) => {
  if (!req.user || !req.user.isGuest) {
    return next(new AuthorizationError('Action restricted exclusively to guest accounts'));
  }
  next();
};

module.exports = guestAuth;
