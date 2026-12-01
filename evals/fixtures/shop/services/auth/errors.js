'use strict';

// Error types used by the auth service. Each carries an HTTP status for the API layer.
class AuthError extends Error {
  constructor(message, status = 500, details = undefined) {
    super(message);
    this.name = 'AuthError';
    this.status = status;
    this.details = details;
  }
}

class NotFoundError extends AuthError {
  constructor(message, details) {
    super(message, 404, details);
    this.name = 'NotFoundError';
  }
}

class ConflictError extends AuthError {
  constructor(message, details) {
    super(message, 409, details);
    this.name = 'ConflictError';
  }
}

class ValidationError extends AuthError {
  constructor(message, details) {
    super(message, 422, details);
    this.name = 'ValidationError';
  }
}

class ForbiddenError extends AuthError {
  constructor(message, details) {
    super(message, 403, details);
    this.name = 'ForbiddenError';
  }
}

class UnavailableError extends AuthError {
  constructor(message, details) {
    super(message, 503, details);
    this.name = 'UnavailableError';
  }
}

class TimeoutError extends AuthError {
  constructor(message, details) {
    super(message, 504, details);
    this.name = 'TimeoutError';
  }
}

function toResponse(err) {
  if (err instanceof AuthError) {
    return { status: err.status, body: { error: err.name, message: err.message, details: err.details } };
  }
  return { status: 500, body: { error: 'InternalError', message: 'unexpected error' } };
}

module.exports = { AuthError, NotFoundError, ConflictError, ValidationError, ForbiddenError, UnavailableError, TimeoutError, toResponse };
