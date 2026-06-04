/**
 * Standardized System Error classes and utilities
 */

export class AppError extends Error {
  public code: string;
  public statusCode: number;
  public isOperational: boolean;

  constructor(code: string, message: string, statusCode: number = 400, isOperational: boolean = true) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    
    // Captures the trace where this was instantiated, maintaining a clean stack
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super('ERR_VALIDATION_FAILED', message, 400);
  }
}

export class UserExistsError extends AppError {
  constructor(message: string) {
    super('ERR_USER_ALREADY_EXISTS', message, 409);
  }
}

export class DatabaseTimeoutError extends AppError {
  constructor(message: string) {
    super('ERR_DATABASE_TIMEOUT', message, 503);
  }
}
