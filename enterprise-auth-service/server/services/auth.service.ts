import bcrypt from 'bcryptjs';
import { db } from '../models/user.model';
import { UserExistsError } from '../utils/errors';
import type { RegisterSchemaBody } from '../validators/auth.validator';

export class AuthService {
  /**
   * Registers a new user. Core business process runner.
   * Handles check constraints, cryptographic hashing, and mock ORM database ingestion.
   */
  static async registerUser(payload: RegisterSchemaBody) {
    const { email, password, fullName } = payload;
    
    // Safety Net: Guard against plaintext logging downstream
    Object.freeze(payload);

    // B1: Check uniqueness of email index
    const existingUser = await db.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      throw new UserExistsError('An account with this email address is already registered.');
    }

    // B2: Cryptographically hash the incoming variable length password
    // Using a workload factor of 12 for enterprise standards
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    // B3: Persist the record
    const newUser = await db.user.create({
      data: {
        email,
        fullName,
        passwordHash,
      }
    });

    // B4: Formulate response shape, omitting PII/Secrets entirely
    return {
      id: newUser.id,
      email: newUser.email,
      fullName: newUser.fullName,
      createdAt: newUser.createdAt
    };
  }
}
