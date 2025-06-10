/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Download, X, Smartphone } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Detectar iOS
    const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(iOS);

    // Detectar si ya está instalada como PWA
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone === true;
    setIsStandalone(standalone);

    // Listener para el evento beforeinstallprompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);

      // Mostrar el prompt solo si no está instalada y no se ha rechazado antes
      const hasRejected = localStorage.getItem("pwa-install-rejected");
      if (!hasRejected && !standalone) {
        setShowInstallPrompt(true);
      }
    };

    // Listener para cuando la app se instala
    const handleAppInstalled = () => {
      setShowInstallPrompt(false);
      setDeferredPrompt(null);
      localStorage.removeItem("pwa-install-rejected");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    // Para iOS, mostrar instrucciones si no está instalada
    if (iOS && !standalone) {
      const hasRejected = localStorage.getItem("pwa-install-rejected");
      if (!hasRejected) {
        setTimeout(() => setShowInstallPrompt(true), 3000); // Mostrar después de 3 segundos
      }
    }

    // Mostrar el prompt después de que el usuario haya interactuado con la app
    const handleUserInteraction = () => {
      if (iOS && !standalone && !localStorage.getItem("pwa-install-rejected")) {
        setTimeout(() => setShowInstallPrompt(true), 3000);
        window.removeEventListener("scroll", handleUserInteraction);
        window.removeEventListener("click", handleUserInteraction);
      }
    };

    window.addEventListener("scroll", handleUserInteraction);
    window.addEventListener("click", handleUserInteraction);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
      window.removeEventListener("scroll", handleUserInteraction);
      window.removeEventListener("click", handleUserInteraction);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;

      // Trackear el resultado
      if (outcome === "accepted") {
        // analytics.track('PWA Installed');
      } else {
        // analytics.track('PWA Installation Rejected');
        localStorage.setItem("pwa-install-rejected", "true");
      }

      setDeferredPrompt(null);
      setShowInstallPrompt(false);
    }
  };

  const handleDismiss = () => {
    setShowInstallPrompt(false);
    const attempts = Number(
      localStorage.getItem("pwa-install-attempts") || "0"
    );
    if (attempts >= 2) {
      localStorage.setItem("pwa-install-rejected", "true");
    } else {
      localStorage.setItem("pwa-install-attempts", String(attempts + 1));
      // Mostrar de nuevo después de una semana
      setTimeout(() => setShowInstallPrompt(true), 7 * 24 * 60 * 60 * 1000);
    }
  };

  // No mostrar si ya está instalada o en modo standalone
  if (isStandalone || !showInstallPrompt) {
    return null;
  }

  return (
    <div className="fixed top-4 left-4 right-4 z-50 md:left-auto md:right-4 md:max-w-sm">
      <Card className="shadow-lg border-purple-200 dark:border-purple-800 bg-gradient-to-r from-purple-50/95 to-pink-50/95 dark:from-purple-900/90 dark:to-pink-900/90 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/50 rounded-lg">
                <Smartphone className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <CardTitle className="text-sm font-semibold text-gray-900 dark:text-white">
                  Instalar Vinofy
                </CardTitle>
                <CardDescription className="text-xs dark:text-gray-400">
                  {isIOS
                    ? "Agregar a pantalla de inicio"
                    : "Instalar como aplicación"}
                </CardDescription>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDismiss}
              className="h-6 w-6 p-0 text-gray-400 hover:text-gray-600"
              aria-label="Cerrar prompt de instalación"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {isIOS ? (
            <div className="space-y-3">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Para instalar esta app en tu iPhone:
              </p>
              <ol className="text-xs text-gray-600 dark:text-gray-400 space-y-1 list-decimal list-inside">
                <li>Toca el botón de compartir en Safari</li>
                <li>Selecciona &quot;Agregar a pantalla de inicio&quot;</li>
                <li>Toca &quot;Agregar&quot; para confirmar</li>
              </ol>
              <Button
                onClick={handleDismiss}
                variant="outline"
                size="sm"
                className="w-full text-xs"
              >
                Entendido
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Instala Vinofy para acceso rápido y funciones offline.
              </p>
              <div className="flex space-x-2">
                <Button
                  onClick={handleInstallClick}
                  size="sm"
                  className="flex-1 text-xs bg-purple-600 hover:bg-purple-700"
                >
                  <Download className="h-3 w-3 mr-1" />
                  Instalar
                </Button>
                <Button
                  onClick={handleDismiss}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                >
                  Ahora no
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
