const { AppError } = require('../errors/AppError');
const { formatResponse } = require('../utils/response');

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  let errors = err.errors || [];

  if (err.name === 'ValidationError' && !err.statusCode) {
    statusCode = 400;
  } else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid authentication token';
  } else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Authentication token has expired';
  } else if (err.code === 11000) {
    statusCode = 409;
    message = 'Duplicate key resource conflict';
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    errors = [`${field} already exists`];
  }

  if (process.env.NODE_ENV === 'development' && statusCode === 500) {
    console.error('🔥 Server Exception Stack:', err);
  }

  res.status(statusCode).json(formatResponse(false, message, null, errors, req ? req.id : null));
};

module.exports = errorHandler;
