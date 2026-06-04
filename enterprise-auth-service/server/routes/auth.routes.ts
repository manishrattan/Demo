import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { validate } from '../middlewares/validate.middleware';
import { registerSchema } from '../validators/auth.validator';

const router = Router();

/**
 * [POST] /api/v1/auth/register
 * Enterprise endpoint responsible for user ingestion.
 * Piped completely through Global ZOD validator beforehand.
 */
router.post(
  '/register',
  validate(registerSchema),
  AuthController.register
);

export default router;
