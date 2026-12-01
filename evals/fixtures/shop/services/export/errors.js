'use strict';

// Error types used by the export service. Each carries an HTTP status for the API layer.
class ExportError extends Error {
  constructor(message, status = 500, details = undefined) {
    super(message);
    this.name = 'ExportError';
    this.status = status;
    this.details = details;
  }
}

class NotFoundError extends ExportError {
  constructor(message, details) {
    super(message, 404, details);
    this.name = 'NotFoundError';
  }
}

class ConflictError extends ExportError {
  constructor(message, details) {
    super(message, 409, details);
    this.name = 'ConflictError';
  }
}

class ValidationError extends ExportError {
  constructor(message, details) {
    super(message, 422, details);
    this.name = 'ValidationError';
  }
}

class ForbiddenError extends ExportError {
  constructor(message, details) {
    super(message, 403, details);
    this.name = 'ForbiddenError';
  }
}

class UnavailableError extends ExportError {
  constructor(message, details) {
    super(message, 503, details);
    this.name = 'UnavailableError';
  }
}

class TimeoutError extends ExportError {
  constructor(message, details) {
    super(message, 504, details);
    this.name = 'TimeoutError';
  }
}

function toResponse(err) {
  if (err instanceof ExportError) {
    return { status: err.status, body: { error: err.name, message: err.message, details: err.details } };
  }
  return { status: 500, body: { error: 'InternalError', message: 'unexpected error' } };
}

module.exports = { ExportError, NotFoundError, ConflictError, ValidationError, ForbiddenError, UnavailableError, TimeoutError, toResponse };
