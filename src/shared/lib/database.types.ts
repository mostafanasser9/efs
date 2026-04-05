/**
 * Type definitions for Supabase database tables and authentication
 * Ensures type safety across the entire application
 */

export interface Profile {
  id: string; // UUID
  full_name: string | null;
  avatar_url: string | null;
  preferred_language: "en" | "ar";
  theme: "dark" | "light";
  is_premium: boolean;
  created_at: string;
  updated_at: string;
}

export interface AuthUser {
  id: string;
  email: string;
  user_metadata: Record<string, any>;
  last_sign_in_at: string | null;
  created_at: string;
}

export interface AuthSession {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  expires_in: number;
  token_type: string;
  user: AuthUser;
}
