"use client";

import { useState } from "react";
import { MoreVertical } from "lucide-react";
import { createBrowserClient } from "@supabase/ssr";
import { useRouter } from "next/navigation";

export function MobileUserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleSignOut = async () => {
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || "",
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
    );

    await supabase.auth.signOut();
    // No longer redirecting to login - stay on main page
    // router.push("/auth/login");
    window.dispatchEvent(new CustomEvent('authChange'));
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-zinc-900 rounded-lg transition-colors"
        aria-label="User menu"
      >
        <MoreVertical className="w-5 h-5 text-zinc-400" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-zinc-900 border border-zinc-800 rounded-lg shadow-lg z-50">
          <button
            onClick={() => {
              handleSignOut();
              setIsOpen(false);
            }}
            className="w-full text-left px-4 py-2.5 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100 transition-colors rounded-lg first:rounded-t-lg last:rounded-b-lg"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
