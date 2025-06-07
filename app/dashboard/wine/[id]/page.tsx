/* eslint-disable @next/next/no-img-element */
"use client";

import type React from "react";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Edit, Star, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { EditModal } from "./editModal";
import { Wine } from "@/types/wine";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { useAuth } from "@/hooks/useAuth";
import { updateWineRepository, deleteWineRepository } from "@/repository/sql";
import { useToast } from "@/components/ui/use-toast";
import { Toaster } from "@/components/ui/toaster";
import Loading from "../../loading";

export default function WineDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const { toast } = useToast();
  const { wines, refreshWines } = useApp();
  const wineId = Number.parseInt(params.id as string);
  const wine = wines?.find((w) => w.id === wineId);

  // Estados para los modales
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (wines === null) {
    return <Loading />;
  }

  if (!wine || !user) {
    return (
      <>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center mt-16">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Vino no encontrado
            </h1>
            <Link href="/dashboard">
              <Button>Volver al Dashboard</Button>
            </Link>
          </div>
        </div>
        <Toaster />
      </>
    );
  }

  const handleDelete = async () => {
    setIsLoading(true);

    try {
      await deleteWineRepository(wine.id, user.id);
      await refreshWines();

      toast({
        title: "¡Vino eliminado!",
        description: "El vino ha sido eliminado exitosamente de tu colección.",
        variant: "success",
      });
      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);
    } catch (error) {
      console.error("Error al eliminar el vino:", error);
      toast({
        title: "Error",
        description:
          "Hubo un error al eliminar el vino. Por favor intenta nuevamente.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setIsDeleteModalOpen(false);
    }
  };

  const handleSaveWine = async (updatedWine: Wine) => {
    try {
      await updateWineRepository(updatedWine);
      await refreshWines();

      toast({
        title: "¡Vino actualizado!",
        description: "Los cambios han sido guardados exitosamente.",
        variant: "success",
      });
    } catch (error) {
      console.error("Error al actualizar el vino:", error);
      toast({
        title: "Error",
        description:
          "Hubo un error al actualizar el vino. Por favor intenta nuevamente.",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Imagen del vino */}
            <div className="space-y-6">
              <div className="aspect-square bg-gray-100 dark:bg-gray-700 rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={wine.image || "/image2.png"}
                  alt={wine.name}
                  className="w-full h-full object-contain"
                  style={{
                    viewTransitionName: "wine-image",
                  }}
                />
              </div>

              {/* Acciones */}
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setIsEditModalOpen(true)}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Editar
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                  onClick={() => setIsDeleteModalOpen(true)}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Eliminar
                </Button>
              </div>
            </div>

            {/* Información del vino */}
            <div className="space-y-6">
              {/* Título y badges */}
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-4 h-4 rounded-full ${
                          wine.type === "tinto" ? "bg-red-500" : "bg-yellow-400"
                        }`}
                      ></div>
                      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        {wine.name}
                      </h1>
                    </div>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                      {wine.winery}
                    </p>
                  </div>
                  <Badge
                    variant={wine.type === "tinto" ? "destructive" : "default"}
                    className={
                      wine.type === "tinto"
                        ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                        : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                    }
                  >
                    {wine.type === "tinto" ? "🍷 Tinto" : "🥂 Blanco"}
                  </Badge>
                </div>

                {/* Puntuación */}
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-400/50 fill-yellow-400/50" />
                  <span className="text-xl font-semibold text-gray-900 dark:text-white">
                    {wine.rating}
                    <span className="text-[12px] text-gray-400 dark:text-gray-500 text-bottom relative left-[2px]">
                      /10
                    </span>
                  </span>
                </div>
              </div>

              <Card className="dark:bg-gray-800 dark:border-gray-700 gap-2">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Cepas
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2">
                    {wine.grapes.map((grape) => (
                      <Badge
                        key={grape}
                        variant="secondary"
                        className="text-base"
                      >
                        {grape}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Información básica */}
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
                {wine.region && (
                  <Card className="dark:bg-gray-800 dark:border-gray-700">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Región
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-lg font-semibold dark:text-white">
                        {wine.region}
                      </p>
                    </CardContent>
                  </Card>
                )}

                {wine.vintage && (
                  <Card className="dark:bg-gray-800 dark:border-gray-700">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Añada
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-lg font-semibold dark:text-white">
                        {wine.vintage}
                      </p>
                    </CardContent>
                  </Card>
                )}

                {wine.price && (
                  <Card className="dark:bg-gray-800 dark:border-gray-700">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Precio
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-lg font-semibold dark:text-white">
                        {wine.price}
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Audio */}
              {wine.audio && (
                <Card className="dark:bg-gray-800 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="dark:text-white">Audio</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <audio src={wine.audio} controls />
                  </CardContent>
                </Card>
              )}

              {/* Descripción */}
              {wine.description && (
                <Card className="dark:bg-gray-800 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="dark:text-white">
                      Descripción
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {wine.description}
                    </p>
                  </CardContent>
                </Card>
              )}

              {/* Fecha agregada */}
              <div className="flex flex-row-reverse text-sm text-gray-500 dark:text-gray-500">
                Agregado el{" "}
                {new Date(wine.date_added).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Edición */}
      <EditModal
        isOpen={isEditModalOpen}
        onOpenChange={setIsEditModalOpen}
        wine={wine}
        onSave={handleSaveWine}
      />

      {/* Modal de Confirmación de Eliminación */}
      <AnimatePresence>
        {isDeleteModalOpen && (
          <AlertDialog
            open={isDeleteModalOpen}
            onOpenChange={setIsDeleteModalOpen}
          >
            <AlertDialogContent className="dark:bg-gray-800 dark:border-gray-700">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
              >
                <AlertDialogHeader>
                  <AlertDialogTitle className="dark:text-white">
                    ¿Estás seguro?
                  </AlertDialogTitle>
                  <AlertDialogDescription className="dark:text-gray-400">
                    Esta acción no se puede deshacer. El vino &quot;{wine.name}
                    &quot; será eliminado permanentemente de tu colección.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
                    Cancelar
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDelete}
                    disabled={isLoading}
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    {isLoading ? "Eliminando..." : "Sí, eliminar"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </motion.div>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </AnimatePresence>
      <Toaster />
    </>
  );
}
