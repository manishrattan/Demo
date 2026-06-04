import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';
import { ZodError } from 'zod';

/**
 * Global Express error handling middleware.
 * All routing logic forwards unexpected/expected errors here.
 */
export const globalErrorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  // Strip sensitive logging (mask password if it ever leaks in request object during payload dumps, 
  // though typically handled at the winston/pino layer, we just console.error the raw error safely).
  console.error('[SERVICE EXCEPTION]:\n', err.stack || err);

  // Zod Validation Handling
  if (err instanceof ZodError || err.name === 'ZodError') {
    const issues = (err as any).issues || (err as any).errors || [];
    const errorMessages = issues.map((e: any) => e.message).join('. ') || 'Validation failed';
    res.status(400).json({
      success: false,
      error: {
        code: 'ERR_VALIDATION_FAILED',
        message: errorMessages,
        timestamp: new Date().toISOString(),
      },
    });
    return;
  }

  // App-specific business rules
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      error: {
        code: err.code,
        message: err.message,
        timestamp: new Date().toISOString(),
      },
    });
    return;
  }

  // Unhandled / Unexpected Crashing Exceptions
  res.status(500).json({
    success: false,
    error: {
      code: 'ERR_INTERNAL_SERVER_ERROR',
      message: 'An unexpected system fault occurred.',
      timestamp: new Date().toISOString(),
    },
  });
};
