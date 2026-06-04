import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';

/**
 * Controller namespace for explicit functional routes interacting with auth scope.
 */
export class AuthController {
  /**
   * Primary orchestrator for the POST /register interaction.
   */
  static async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // 1. Process via strictly isolated Service Layer
      const registeredUser = await AuthService.registerUser(req.body);

      // 2. Conform Output Response explicitly format requested
      res.status(201).json({
        success: true,
        data: {
          id: registeredUser.id,
          email: registeredUser.email,
          fullName: registeredUser.fullName,
          createdAt: registeredUser.createdAt,
          message: 'User successfully registered.',
        }
      });
    } catch (error) {
      // Directs strictly towards centralized routing exception intercepter logic
      next(error);
    }
  }
}
