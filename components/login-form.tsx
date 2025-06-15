"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { loginMediaSocialRepository } from "@/repository/sql";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Chrome, Twitter } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Logo } from "@/lib/svg";

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const { loading, user } = useAuth();

  const handleSocialLogin = async (
    provider: "google" | "facebook" | "twitter"
  ) => {
    setIsLoading(true);
    setStatus("idle");

    try {
      await loginMediaSocialRepository(provider);
    } catch (error) {
      setStatus("error");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (loading || user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 dark:border-purple-400" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="bg-purple-600 p-3 rounded-full">
            <Logo />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Vinofy
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Registrá y gestioná tu colección de vinos
        </p>
      </div>

      <Card className="dark:bg-gray-800 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="dark:text-white">Iniciar Sesión</CardTitle>
          <CardDescription className="dark:text-gray-400">
            Elige tu método preferido para acceder
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <Tabs defaultValue="social" className="w-full">
            <TabsContent value="social" className="space-y-4">
              {status === "error" && (
                <Alert className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900">
                  <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                  <AlertDescription className="text-red-600 dark:text-red-400">
                    Ocurrió un error al iniciar sesión
                  </AlertDescription>
                </Alert>
              )}
              <div className="grid gap-4">
                {/* Google */}
                <Button
                  type="button"
                  className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:hover:bg-indigo-900/30 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 h-12 text-base font-medium"
                  onClick={() => handleSocialLogin("google")}
                  disabled={isLoading}
                >
                  <Chrome className="mr-3 h-5 w-5" />
                  Continuar con Google
                </Button>
                {/* Facebook */}
                {/* <Button
                  type="button"
                  className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:hover:bg-indigo-900/30 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 h-12 text-base font-medium"
                  onClick={() => handleSocialLogin("facebook")}
                  disabled={isLoading}
                >
                  <Facebook className="mr-3 h-5 w-5" />
                  Continuar con Facebook (próximamente)
                </Button> */}

                {/* Twitter */}
                <Button
                  type="button"
                  className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:hover:bg-indigo-900/30 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 h-12 text-base font-medium"
                  onClick={() => handleSocialLogin("twitter")}
                  disabled={isLoading}
                >
                  <Twitter className="mr-3 h-5 w-5" />
                  Continuar con Twitter
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
