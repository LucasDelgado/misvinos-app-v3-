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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  loginMagicLinkRepository,
  loginMediaSocialRepository,
} from "@/repository/sql";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle2, AlertCircle, Wine, Mail, Chrome } from "lucide-react";

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus("idle");
    setErrorMessage("");

    try {
      await loginMagicLinkRepository(email);
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Ocurrió un error al enviar el enlace"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider: "google" | "facebook") => {
    setIsLoading(true);
    setStatus("idle");
    setErrorMessage("");

    try {
      await loginMediaSocialRepository(provider);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : `Error al iniciar sesión con ${provider}`
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="bg-purple-600 p-3 rounded-full">
            <Wine className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          MisVinos
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Registra y gestiona tu colección de vinos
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
            <TabsList className="flex w-full border-b border-gray-200 dark:border-gray-700 mb-6 bg-transparent">
              <TabsTrigger
                value="social"
                className="flex-1 px-0 pb-4 font-medium text-sm text-gray-500 dark:text-gray-400 rounded-none border-0 bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-purple-600 dark:data-[state=active]:text-purple-400 data-[state=active]:border-b-2 data-[state=active]:border-purple-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <Chrome className="h-4 w-4" />
                  <span>Redes Sociales</span>
                </div>
              </TabsTrigger>
              {/* <TabsTrigger
                value="email"
                className="flex-1 px-0 pb-4 font-medium text-sm text-gray-500 dark:text-gray-400 rounded-none border-0 bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-purple-600 dark:data-[state=active]:text-purple-400 data-[state=active]:border-b-2 data-[state=active]:border-purple-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>Email</span>
                </div>
              </TabsTrigger> */}
            </TabsList>

            <TabsContent value="social" className="space-y-4 pt-4">
              <div className="grid gap-4">
                <Button
                  type="button"
                  className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:hover:bg-indigo-900/30 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 h-12 text-base font-medium"
                  onClick={() => handleSocialLogin("google")}
                  disabled={isLoading}
                >
                  <Chrome className="mr-3 h-5 w-5" />
                  Continuar con Google
                </Button>
                {/* <Button
                  type="button"
                  className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:hover:bg-indigo-900/30 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 h-12 text-base font-medium"
                  onClick={() => handleSocialLogin("facebook")}
                  disabled={isLoading}
                >
                  <Facebook className="mr-3 h-5 w-5" />
                  Continuar con Facebook (próximamente)
                </Button> */}
              </div>
            </TabsContent>

            {/* <TabsContent value="email" className="pt-4">
              <form onSubmit={handleAuth} className="space-y-4">
                {status === "success" && (
                  <Alert className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900">
                    <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                    <AlertDescription className="text-green-600 dark:text-green-400">
                      ¡Enlace enviado! Revisa tu email para acceder.
                    </AlertDescription>
                  </Alert>
                )}

                {status === "error" && (
                  <Alert className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900">
                    <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                    <AlertDescription className="text-red-600 dark:text-red-400">
                      {errorMessage}
                    </AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email" className="dark:text-white">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="tu@email.com"
                      className="pl-10 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full h-12 text-base font-medium"
                  variant="purple"
                  disabled={isLoading || status === "success"}
                >
                  {isLoading ? "Enviando enlace..." : "Enviar enlace de acceso"}
                </Button>
              </form>
            </TabsContent> */}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
