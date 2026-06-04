import { Request, Response, NextFunction } from 'express';
import { AnyZodObject } from 'zod';

/**
 * Middleware to intercept and validate requests via Zod.
 * Forwards to Express NextFunction if passed, otherwise throws into Global Error Handler.
 */
export const validate = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      // Forward the ZodError into the centralized Express Error Handler
      next(error);
    }
  };
};
