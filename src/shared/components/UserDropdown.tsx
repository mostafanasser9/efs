"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { motion, AnimatePresence } from "framer-motion";
import { signOut, getCurrentUser, getProfile } from "@/shared/lib/authService";
import type { Profile } from "@/shared/lib/database.types";

interface UserDropdownProps {
  className?: string;
}

export function UserDropdown({ className = "" }: UserDropdownProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [cachedAvatarUrl, setCachedAvatarUrl] = useState<string | null>(null);
  const [cachedFullName, setCachedFullName] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load cached data first (enterprise: show instantly, no loading flicker)
    const cachedAvatar = localStorage.getItem("user_avatar_url");
    const cachedName = localStorage.getItem("user_full_name");
    if (cachedAvatar) setCachedAvatarUrl(cachedAvatar);
    if (cachedName) setCachedFullName(cachedName);

    const loadUserData = async () => {
      try {
        const user = await getCurrentUser();
        if (user) {
          setUserEmail(user.email || "");
          const userProfile = await getProfile(user.id);
          setProfile(userProfile);
          // Cache both avatar URL and full name for instant display
          if (userProfile?.avatar_url) {
            localStorage.setItem("user_avatar_url", userProfile.avatar_url);
            setCachedAvatarUrl(userProfile.avatar_url);
          }
          if (userProfile?.full_name) {
            localStorage.setItem("user_full_name", userProfile.full_name);
            setCachedFullName(userProfile.full_name);
          }
        }
      } catch (error) {
        console.debug("Failed to load user data:", error);
        // User not logged in - continue with loading state
      } finally {
        setIsLoading(false);
      }
    };

    loadUserData();

    // Listen for profile-updated events from other tabs/windows
    const handleStorageChange = () => {
      loadUserData();
    };

    window.addEventListener("storage", handleStorageChange);
    // Re-fetch on visibility change (user switches tabs)
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        loadUserData();
      }
    });

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      document.removeEventListener("visibilitychange", loadUserData);
    };
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut();
      setOpen(false);
      // Clear local state and cache
      setProfile(null);
      setUserEmail("");
      setCachedAvatarUrl(null);
      setCachedFullName(null);
      localStorage.removeItem("user_avatar_url");
      localStorage.removeItem("user_full_name");
      // No longer redirecting to login - stay on main page
      // router.push("/auth/login");
      window.dispatchEvent(new CustomEvent('authChange'));
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  // Use cached full name first (enterprise pattern), fallback to profile, then initials
  const fullNameForInitials = cachedFullName || profile?.full_name;
  const initials = fullNameForInitials
    ? fullNameForInitials
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  const displayName = fullNameForInitials || userEmail.split("@")[0];
  
  // Check if we have an image to display
  const hasImage = !!(cachedAvatarUrl || profile?.avatar_url);

  return (
    <DropdownMenu.Root open={open} onOpenChange={setOpen}>
      <DropdownMenu.Trigger asChild>
        <motion.button
          className={`relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 hover:border-zinc-600 transition-all duration-200 cursor-pointer group overflow-hidden ${className}`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {cachedAvatarUrl || profile?.avatar_url ? (
            <img
              src={(cachedAvatarUrl || profile?.avatar_url) as string}
              alt={profile?.full_name || "User"}
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback to initials if image fails to load
                const target = e.currentTarget;
                target.style.display = "none";
              }}
            />
          ) : null}
          {!hasImage && (
            <span className="text-xs font-bold text-zinc-100">{initials}</span>
          )}
          <motion.div
            className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-zinc-900"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.button>
      </DropdownMenu.Trigger>

      <AnimatePresence>
        {open && (
          <DropdownMenu.Portal>
            <DropdownMenu.Content asChild>
              <motion.div
                className="z-50 min-w-[240px] rounded-lg bg-zinc-900/95 backdrop-blur-lg border border-zinc-700 shadow-xl overflow-hidden"
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
              >
                {/* User Info Section */}
                <div className="px-4 py-3 border-b border-zinc-700/50">
                  <p className="text-sm font-semibold text-zinc-100 truncate">
                    {displayName}
                  </p>
                  <p className="text-xs text-zinc-400 truncate">{userEmail}</p>
                </div>

                {/* Menu Items */}
                <div className="py-2">
                  <DropdownMenu.Item asChild>
                    <Link
                      href="/profile"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-zinc-300 hover:bg-zinc-800/50 transition-colors cursor-pointer"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Profile Settings</span>
                    </Link>
                  </DropdownMenu.Item>
                </div>

                {/* Divider */}
                <div className="h-px bg-zinc-700/50" />

                {/* Sign Out */}
                <div className="py-2">
                  <DropdownMenu.Item asChild>
                    <button
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-zinc-400 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      <span>Sign Out</span>
                    </button>
                  </DropdownMenu.Item>
                </div>
              </motion.div>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        )}
      </AnimatePresence>
    </DropdownMenu.Root>
  );
}
