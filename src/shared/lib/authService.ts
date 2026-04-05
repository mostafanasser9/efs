import { supabase } from "./supabase";
import type { AuthError as SupabaseAuthError } from "@supabase/supabase-js";
import type { Profile } from "./database.types";

/**
 * WealthGuard Auth Service
 * Handles all authentication operations with comprehensive error handling
 */

export interface SignUpData {
  email: string;
  password: string;
  fullName?: string;
}

export interface SignInData {
  email: string;
  password: string;
}

export interface PasswordResetData {
  email: string;
}

export class AuthError extends Error {
  constructor(
    public code: string,
    message: string,
    public details?: Record<string, any>
  ) {
    super(message);
    this.name = "AuthError";
  }
}

// ==================== Sign Up ====================
export async function signUp(data: SignUpData) {
  try {
    const { email, password, fullName } = data;

    const { data: authData, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName || email.split("@")[0],
        },
        emailRedirectTo: typeof window !== "undefined" ? `${window.location.origin}/auth/callback` : undefined,
      },
    });

    if (signUpError) {
      throw new AuthError(
        signUpError.code || "SIGNUP_ERROR",
        signUpError.message,
        signUpError
      );
    }

    return {
      success: true,
      user: authData.user,
      session: authData.session,
      message: "Signup successful! Check your email for confirmation.",
    };
  } catch (error) {
    if (error instanceof AuthError) throw error;
    const message = error instanceof Error ? error.message : "Signup failed";
    console.error("Signup error:", message);
    throw new AuthError(
      "SIGNUP_FAILED",
      message
    );
  }
}

// ==================== Sign In ====================
export async function signIn(data: SignInData) {
  try {
    const { email, password } = data;

    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new AuthError(
        error.code || "SIGNIN_ERROR",
        error.message,
        error
      );
    }

    // Fetch user profile
    const profile = await getProfile(authData.user.id);

    return {
      success: true,
      user: authData.user,
      session: authData.session,
      profile,
    };
  } catch (error) {
    if (error instanceof AuthError) throw error;
    throw new AuthError(
      "SIGNIN_FAILED",
      error instanceof Error ? error.message : "Sign in failed"
    );
  }
}

// ==================== Sign Out ====================
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new AuthError("SIGNOUT_ERROR", error.message, error);
    }
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) throw error;
    throw new AuthError(
      "SIGNOUT_FAILED",
      error instanceof Error ? error.message : "Sign out failed"
    );
  }
}

// ==================== Password Reset ====================
export async function resetPassword(data: PasswordResetData) {
  try {
    const { email } = data;

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    });

    if (error) {
      throw new AuthError(
        error.code || "RESET_ERROR",
        error.message,
        error
      );
    }

    return {
      success: true,
      message: "Password reset email sent. Check your inbox.",
    };
  } catch (error) {
    if (error instanceof AuthError) throw error;
    throw new AuthError(
      "RESET_FAILED",
      error instanceof Error ? error.message : "Password reset failed"
    );
  }
}

// ==================== Update Password ====================
export async function updatePassword(newPassword: string) {
  try {
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      throw new AuthError("UPDATE_PASSWORD_ERROR", error.message, error);
    }

    return { success: true, message: "Password updated successfully" };
  } catch (error) {
    if (error instanceof AuthError) throw error;
    throw new AuthError(
      "UPDATE_PASSWORD_FAILED",
      error instanceof Error ? error.message : "Password update failed"
    );
  }
}

// ==================== Get Current Session ====================
export async function getSession() {
  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error) {
      throw new AuthError("SESSION_ERROR", error.message, error);
    }

    return session;
  } catch (error) {
    if (error instanceof AuthError) throw error;
    return null;
  }
}

// ==================== Get Current User ====================
export async function getCurrentUser() {
  try {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    // If there's an error but it's just "no user", return null (not an error)
    if (error) {
      console.debug("Auth debug:", error.message);
      return null;
    }

    return user;
  } catch (error) {
    console.debug("getCurrentUser error:", error);
    return null;
  }
}

// ==================== Profile Operations ====================
export async function getProfile(userId?: string): Promise<Profile | null> {
  try {
    const user = await getCurrentUser();
    const id = userId || user?.id;

    if (!id) {
      throw new AuthError("NO_USER", "User not authenticated");
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", id)
      .single();

    if (error && error.code !== "PGRST116") {
      // PGRST116 = no rows returned
      throw new AuthError("PROFILE_ERROR", error.message, error);
    }

    return data as Profile | null;
  } catch (error) {
    if (error instanceof AuthError) throw error;
    return null;
  }
}

export async function updateProfile(updates: Partial<Profile>) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      throw new AuthError("NO_USER", "User not authenticated");
    }

    // Use any to bypass Supabase's strict generic typing
    const { data, error } = await (supabase
      .from("profiles") as any)
      .update(updates)
      .eq("id", user.id)
      .select()
      .single();

    if (error) {
      throw new AuthError("UPDATE_PROFILE_ERROR", error.message, error);
    }

    return data as Profile;
  } catch (error) {
    if (error instanceof AuthError) throw error;
    throw new AuthError(
      "UPDATE_PROFILE_FAILED",
      error instanceof Error ? error.message : "Profile update failed"
    );
  }
}

// ==================== Subscription Status ====================
export async function getPremiumStatus(): Promise<boolean> {
  try {
    const profile = await getProfile();
    return profile?.is_premium ?? false;
  } catch {
    return false;
  }
}

// ==================== Language Preference ====================
export async function updateLanguagePreference(language: "en" | "ar") {
  return updateProfile({ preferred_language: language });
}

// ==================== Theme Preference ====================
export async function updateThemePreference(theme: "dark" | "light") {
  return updateProfile({ theme });
}
