class AppError extends Error {
  constructor(message, statusCode = 500, errors = []) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.errors = errors;
    Error.captureStackTrace(this, this.constructor);
  }
}

class AuthenticationError extends AppError {
  constructor(message = 'Authentication failed', errors = []) {
    super(message, 401, errors);
  }
}

class AuthorizationError extends AppError {
  constructor(message = 'Access denied', errors = []) {
    super(message, 403, errors);
  }
}

class ValidationError extends AppError {
  constructor(message = 'Validation failed', errors = []) {
    super(message, 400, errors);
  }
}

class ConflictError extends AppError {
  constructor(message = 'Resource conflict', errors = []) {
    super(message, 409, errors);
  }
}

class NotFoundError extends AppError {
  constructor(message = 'Resource not found', errors = []) {
    super(message, 404, errors);
  }
}

class InternalServerError extends AppError {
  constructor(message = 'Internal server error', errors = []) {
    super(message, 500, errors);
  }
}

module.exports = {
  AppError,
  AuthenticationError,
  AuthorizationError,
  ValidationError,
  ConflictError,
  NotFoundError,
  InternalServerError
};
