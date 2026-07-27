const { AuthorizationError } = require('../errors/AppError');

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AuthorizationError('Authentication required prior to role check'));
    }

    const userRole = (req.user.role || 'user').toUpperCase();
    const allowedRoles = roles.map(r => r.toUpperCase());

    if (!allowedRoles.includes(userRole)) {
      return next(new AuthorizationError(`Access denied. Role '${req.user.role}' is not authorized`));
    }

    next();
  };
};

module.exports = authorize;
