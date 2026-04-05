"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRightIcon, ExclamationCircleIcon, CheckCircleIcon } from "@heroicons/react/24/solid";
import { resetPassword } from "@/shared/lib/authService";
import { AuthError } from "@/shared/lib/authService";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  const validateEmail = (emailValue: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(emailValue);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      await resetPassword({ email });
      setEmailSent(true);
    } catch (err) {
      if (err instanceof AuthError) {
        setError(err.message || "Failed to send reset email");
      } else {
        setError("An unexpected error occurred");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4 py-12">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-zinc-900/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-zinc-800/20 rounded-full blur-3xl" />
      </div>

      <motion.div
        className="relative w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* Glass Card */}
        <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
          {!emailSent ? (
            <>
              {/* Header */}
              <div className="mb-8">
                <motion.h1
                  className="text-3xl font-bold tracking-[-0.03em] text-zinc-100 mb-2"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.4 }}
                >
                  Reset Password
                </motion.h1>
                <motion.p
                  className="text-sm text-zinc-400"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.4 }}
                >
                  Enter your email and we&apos;ll send you a link to reset your password
                </motion.p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Error Message */}
                {error && (
                  <motion.div
                    className="flex items-start gap-3 p-3 rounded-lg bg-red-500/10 border border-red-500/20"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <ExclamationCircleIcon className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-red-300">{error}</p>
                  </motion.div>
                )}

                {/* Email Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                >
                  <label className="block text-sm font-semibold text-zinc-200 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    disabled={isLoading}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-white/30 transition-all duration-200 text-zinc-100 placeholder-zinc-600 outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </motion.div>

                {/* Send Button */}
                <motion.button
                  type="submit"
                  disabled={isLoading}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.4 }}
                  className="w-full py-3 rounded-lg bg-zinc-100 text-zinc-950 font-bold uppercase tracking-widest text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 relative overflow-hidden group"
                >
                  {isLoading ? (
                    <motion.div className="flex items-center justify-center gap-2">
                      <motion.div
                        className="w-2 h-2 rounded-full bg-zinc-950"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 0.6, repeat: Infinity }}
                      />
                      <span>Sending email...</span>
                    </motion.div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <span>Send Reset Link</span>
                      <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  )}
                </motion.button>
              </form>

              {/* Back to Login Link */}
              <motion.div
                className="mt-6 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <Link
                  href="/auth/login"
                  className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors font-semibold"
                >
                  ← Back to Sign In
                </Link>
              </motion.div>
            </>
          ) : (
            <>
              {/* Success State */}
              <motion.div className="text-center">
                <motion.div
                  className="flex justify-center mb-6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  <CheckCircleIcon className="w-16 h-16 text-emerald-400" />
                </motion.div>

                <h2 className="text-2xl font-bold text-zinc-100 mb-2">Check Your Email</h2>
                <p className="text-sm text-zinc-400 mb-6">
                  We&apos;ve sent a password reset link to:
                </p>

                <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-6">
                  <p className="font-mono text-zinc-300 text-sm break-all">{email}</p>
                </div>

                <p className="text-xs text-zinc-500 mb-6">
                  The link will expire in 24 hours. If you don&apos;t see the email, check your spam folder.
                </p>

                <motion.div
                  className="space-y-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                >
                  <Link
                    href="/auth/login"
                    className="block w-full py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-bold uppercase tracking-widest text-sm hover:bg-zinc-200 transition-all"
                  >
                    Back to Sign In
                  </Link>

                  <button
                    onClick={() => {
                      setEmailSent(false);
                      setEmail("");
                      setError("");
                    }}
                    className="block w-full py-2.5 rounded-lg border border-white/10 text-zinc-300 font-bold uppercase tracking-widest text-sm hover:bg-white/5 transition-all"
                  >
                    Try Different Email
                  </button>
                </motion.div>
              </motion.div>
            </>
          )}
        </div>

        {/* Bottom Trust Signal */}
        <motion.p
          className="text-center text-xs text-zinc-500 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.4 }}
        >
          Your data is encrypted and secure. Powered by Supabase.
        </motion.p>
      </motion.div>
    </div>
  );
}
