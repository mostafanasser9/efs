"use client";

import { Header } from "@/shared/components/Header";
import Link from "next/link";
import { Suspense } from "react";
import { MobileUserMenu } from "@/shared/components/MobileUserMenu";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col h-screen w-full bg-zinc-950">
      {/* Desktop Header */}
      <div className="hidden lg:block">
        <Suspense fallback={null}>
          <Header activeTab="profile" />
        </Suspense>
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-50 h-16 w-full border-b border-zinc-800/50 bg-zinc-950/50 backdrop-blur-md flex items-center justify-between px-4">
        <Link
          href="/"
          className="text-sm font-bold text-zinc-400 hover:text-zinc-100 transition-colors"
        >
          ← Back
        </Link>
        <span className="text-sm font-semibold text-zinc-100">Settings</span>
        <MobileUserMenu />
      </div>

      <div className="flex-1 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
