"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/shared/components/Sidebar";
import { Header } from "@/shared/components/Header";

type Tab = "overview" | "rates" | "wealth" | "metals" | "zakat" | "savings";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate refresh for UI feedback
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsRefreshing(false);
  };

  // Listen for global tab changes from components
  useEffect(() => {
    const handleTabChange = (e: any) => setActiveTab(e.detail);
    window.addEventListener('changeTab', handleTabChange);
    return () => window.removeEventListener('changeTab', handleTabChange);
  }, []);

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-[280px_1fr] h-screen w-full transition-all duration-300 ease-in-out">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={(tab) => setActiveTab(tab as Tab)}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
      />
      <div className="flex flex-col overflow-hidden">
        <Header activeTab={activeTab} />
        <main className="flex-1 overflow-auto bg-zinc-950 w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
