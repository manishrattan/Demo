import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    email: z
      .string()
      .email('Must be a valid email format.')
      .max(255, 'Email cannot exceed 255 characters.'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters long.')
      .max(64, 'Password cannot exceed 64 characters.')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter.')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter.')
      .regex(/[0-9]/, 'Password must contain at least one number.'),
    fullName: z
      .string()
      .min(1, 'Full name is required.')
      .max(100, 'Full name cannot exceed 100 characters.'),
  }),
});

export type RegisterSchemaBody = z.infer<typeof registerSchema>['body'];
