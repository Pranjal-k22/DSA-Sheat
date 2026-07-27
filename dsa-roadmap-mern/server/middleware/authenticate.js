const { verifyAccessToken } = require('../utils/jwt');
const authRepository = require('../repositories/AuthRepository');
const { AuthenticationError } = require('../errors/AppError');

const authenticate = async (req, res, next) => {
  try {
    let token;
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }

    if (!token) {
      throw new AuthenticationError('Authentication required. Access token missing');
    }

    const decoded = verifyAccessToken(token);
    if (!decoded || !decoded.id) {
      throw new AuthenticationError('Not authorized. Access token invalid or expired');
    }

    const user = await authRepository.findUserById(decoded.id);
    if (!user || user.status !== 'active') {
      throw new AuthenticationError('User account inactive, suspended, or not found');
    }

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = authenticate;
