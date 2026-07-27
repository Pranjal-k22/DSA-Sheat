const { verifyAccessToken } = require('../utils/jwt');
const authRepository = require('../repositories/AuthRepository');

const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const decoded = verifyAccessToken(token);
      if (decoded && decoded.id) {
        const user = await authRepository.findUserById(decoded.id);
        if (user && user.status === 'active') {
          req.user = user;
        }
      }
    }
  } catch (err) {
    // Ignore errors for optional auth
  }
  next();
};

module.exports = optionalAuth;
