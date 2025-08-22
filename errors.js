class ValidationError extends Error {
  constructor(message, details) {
    super(message);
    this.name = 'ValidationError';
    this.status = 422;
    this.details = details || '';
  }
}

class NotFoundError extends Error {
  constructor(message, details) {
    super(message);
    this.name = 'NotFoundError';
    this.status = 404;
    this.details = details || '';
  }
}

class BadRequestError extends Error {
  constructor(message, details) {
    super(message);
    this.name = 'BadRequestError';
    this.status = 400;
    this.details = details || '';
  }
}

module.exports = { ValidationError, NotFoundError, BadRequestError };