export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  createdAt: string;
  notifications: { classReminders: boolean; orderUpdates: boolean; news: boolean };
}

/** Stored record. Holds a salted PBKDF2 hash, never the password itself. */
export interface StoredUser extends User {
  passwordHash: string;
  salt: string;
}

export interface Session {
  userId: string;
  expiresAt: number;
  remember: boolean;
}

export type AuthErrorCode =
  | "email_taken"
  | "invalid_credentials"
  | "invalid_token"
  | "expired_token"
  | "wrong_password"
  | "unavailable";

export class AuthError extends Error {
  constructor(public code: AuthErrorCode, message: string) {
    super(message);
  }
}
