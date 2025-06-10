"use client";

import { Button } from "@/components/ui/button";
import { Plus, Wine } from "lucide-react";
import Link from "next/link";
import { BoxCollection } from "@/components/boxCollection";
import { WineTab } from "@/components/wineTab";
import { SearchRow } from "@/components/searchRow";
import { WineContent } from "@/components/wineContent";
import { PWAInstallPrompt } from "@/components/pwa-install-prompt";
import { PWAUpdatePrompt } from "@/components/pwa-update-prompt";
import { useApp } from "@/context/AppContext";
import Loading from "./loading";
import { useState } from "react";

export default function Dashboard() {
  const { wines } = useApp();
  const [isLoading, setIsLoading] = useState(false);

  if (wines === null || isLoading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors mt-16 pb-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <BoxCollection />

        {/* Wine Type Tabs */}
        <WineTab />

        {/* Search, View Toggle and Add Button */}
        <SearchRow />

        {/* Wine Content */}
        <WineContent />
      </div>

      {/* Botón flotante para mobile */}
      <Link
        href="/dashboard/add-wine"
        onClick={() => setIsLoading(true)}
        className="sm:hidden"
      >
        <Button
          size="lg"
          className="fixed bottom-6 right-6 p-0 h-16 w-16 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 z-50 bg-purple-500/90 hover:bg-purple-600 backdrop-blur-sm"
        >
          <Plus className="h-5 w-5 text-white" />
          <Wine className="h-7 w-7 text-white" />
        </Button>
      </Link>

      {/* PWA Install Prompt */}
      <PWAInstallPrompt />

      {/* PWA Update Prompt */}
      <PWAUpdatePrompt />
    </div>
  );
}
