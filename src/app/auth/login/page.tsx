"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRightIcon, ExclamationCircleIcon } from "@heroicons/react/24/solid";
import { signIn } from "@/shared/lib/authService";
import { AuthError } from "@/shared/lib/authService";

interface FormErrors {
  email?: string;
  password?: string;
  general?: string;
}

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Validation
  const validateForm = (): boolean => {
    const errors: FormErrors = {};

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      errors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    // Password validation
    if (!formData.password) {
      errors.password = "Password is required";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    setFormErrors({});

    try {
      await signIn({
        email: formData.email,
        password: formData.password,
      });

      // Redirect to dashboard on successful login
      router.push("/");
      router.refresh();
    } catch (error) {
      // Login error - showing user-friendly message
      if (error instanceof AuthError) {
        if (error.code === "SIGNIN_ERROR" || error.message.includes("Invalid login credentials")) {
          setFormErrors({
            general: "Invalid email or password. Please try again.",
          });
        } else {
          setFormErrors({
            general: error.message || "An error occurred during login",
          });
        }
      } else {
        const message = error instanceof Error ? error.message : "An unexpected error occurred";
        setFormErrors({
          general: message.includes("fetch") 
            ? "Network error - please check your connection and try again"
            : message,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (formErrors[name as keyof FormErrors]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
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
          {/* Header */}
          <div className="mb-8">
            <motion.h1
              className="text-3xl font-bold tracking-[-0.03em] text-zinc-100 mb-2"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              Welcome Back
            </motion.h1>
            <motion.p
              className="text-sm text-zinc-400"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
            >
              Sign in to WealthGuard to continue managing your finances
            </motion.p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* General Error Message */}
            {formErrors.general && (
              <motion.div
                className="flex items-start gap-3 p-3 rounded-lg bg-red-500/10 border border-red-500/20"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <ExclamationCircleIcon className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-300">{formErrors.general}</p>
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
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={isLoading}
                placeholder="you@example.com"
                className={`w-full px-4 py-3 rounded-lg bg-white/5 border transition-all duration-200 text-zinc-100 placeholder-zinc-600 outline-none ${
                  formErrors.email
                    ? "border-red-500/50 focus:border-red-500/80"
                    : "border-white/10 focus:border-white/30"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              />
              {formErrors.email && (
                <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                  <ExclamationCircleIcon className="w-3 h-3" />
                  {formErrors.email}
                </p>
              )}
            </motion.div>

            {/* Password Field */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
            >
              <label className="block text-sm font-semibold text-zinc-200 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={isLoading}
                  placeholder="••••••••"
                  className={`w-full px-4 py-3 rounded-lg bg-white/5 border transition-all duration-200 text-zinc-100 placeholder-zinc-600 outline-none ${
                    formErrors.password
                      ? "border-red-500/50 focus:border-red-500/80"
                      : "border-white/10 focus:border-white/30"
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 transition-colors disabled:opacity-50"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {formErrors.password && (
                <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                  <ExclamationCircleIcon className="w-3 h-3" />
                  {formErrors.password}
                </p>
              )}
            </motion.div>

            {/* Forgot Password Link */}
            <motion.div
              className="flex justify-end"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <Link
                href="/auth/forgot-password"
                className="text-xs font-semibold text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                Forgot password?
              </Link>
            </motion.div>

            {/* Sign In Button */}
            <motion.button
              type="submit"
              disabled={isLoading}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="w-full py-3 rounded-lg bg-zinc-100 text-zinc-950 font-bold uppercase tracking-widest text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 relative overflow-hidden group"
            >
              {isLoading ? (
                <motion.div className="flex items-center justify-center gap-2">
                  <motion.div
                    className="w-2 h-2 rounded-full bg-zinc-950"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                  />
                  <span>Signing in...</span>
                </motion.div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <span>Sign In</span>
                  <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <motion.div
            className="my-6 flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs text-zinc-500 font-semibold">New to WealthGuard?</span>
            <div className="flex-1 h-px bg-white/10" />
          </motion.div>

          {/* Sign Up Link */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.4 }}
            className="text-center"
          >
            <p className="text-sm text-zinc-400">
              Don&apos;t have an account?{" "}
              <Link
                href="/auth/signup"
                className="font-semibold text-zinc-100 hover:text-zinc-200 transition-colors"
              >
                Create one now
              </Link>
            </p>
          </motion.div>
        </div>

        {/* Bottom Trust Signal */}
        <motion.p
          className="text-center text-xs text-zinc-500 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          Your data is encrypted and secure. Powered by Supabase.
        </motion.p>
      </motion.div>
    </div>
  );
}
