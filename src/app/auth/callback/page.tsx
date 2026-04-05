"use client";

import { useEffect, useState, Suspense, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { supabase } from "@/shared/lib/supabase";

function AuthCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("Processing your request...");
  const processedRef = useRef(false);

  useEffect(() => {
    // Prevent running the callback multiple times
    if (processedRef.current) return;
    processedRef.current = true;

    const handleCallback = async () => {
      try {
        // Get query parameters
        const code = searchParams.get("code");
        const error = searchParams.get("error");
        const errorDescription = searchParams.get("error_description");

        // Authentication callback processing

        // Handle explicit error from Supabase
        if (error) {
          setStatus("error");
          setMessage(`Error: ${errorDescription || error}`);
          setTimeout(() => router.push("/auth/login"), 3000);
          return;
        }

        // Exchange code for session
        if (!code) {
          setStatus("error");
          setMessage("No authentication code found. Please try signing up again.");
          setTimeout(() => router.push("/auth/signup"), 3000);
          return;
        }

        // Exchanging code for session
        const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
        
        if (exchangeError) {
          // Exchange failed
          setStatus("error");
          setMessage("Failed to verify email. Please try signing up again.");
          setTimeout(() => router.push("/auth/signup"), 3000);
          return;
        }

        if (!data?.session) {
          // No session returned
          setStatus("error");
          setMessage("Session was not created. Please try signing up again.");
          setTimeout(() => router.push("/auth/signup"), 3000);
          return;
        }

        // Exchange successful
        setStatus("success");
        setMessage("Email verified! Redirecting to dashboard...");
        
        // Redirect to dashboard after brief delay
        setTimeout(() => {
          router.push("/");
          router.refresh();
        }, 1500);
      } catch (err) {
        // Unexpected error
        setStatus("error");
        setMessage("An unexpected error occurred. Please try signing up again.");
        setTimeout(() => router.push("/auth/signup"), 3000);
      }
    };

    handleCallback();
  }, [searchParams, router]);

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <motion.div
        className="relative w-full max-w-md text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
          {status === "loading" && (
            <>
              <motion.div
                className="flex justify-center mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-12 h-12 rounded-full border-4 border-white/20 border-t-zinc-100" />
              </motion.div>
              <h2 className="text-xl font-bold text-zinc-100">Verifying...</h2>
              <p className="text-sm text-zinc-400 mt-2">Please wait while we verify your email</p>
            </>
          )}

          {status === "success" && (
            <>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="text-5xl mb-6"
              >
                ✓
              </motion.div>
              <h2 className="text-2xl font-bold text-zinc-100 mb-2">Success!</h2>
              <p className="text-sm text-zinc-400">{message}</p>
            </>
          )}

          {status === "error" && (
            <>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="text-5xl mb-6"
              >
                ✕
              </motion.div>
              <h2 className="text-2xl font-bold text-red-300 mb-2">Error</h2>
              <p className="text-sm text-zinc-400">{message}</p>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-zinc-400">Loading...</div>
      </div>
    }>
      <AuthCallbackContent />
    </Suspense>
  );
}
