/* eslint-disable @next/next/no-img-element */
"use client";

import type React from "react";
import type { CreateWineRequest } from "@/types/wine";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Upload, Star, Camera, X, Plus, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { WINE_TYPES, WineTypeKey } from "@/types/wine";
import { Toaster } from "@/components/ui/toaster";
import { useAuth } from "@/context/AuthContext";
import { AudioBox } from "@/components/audioBox";
import { useWineHandleCUD } from "@/hook/useWineHandleCUD";
import { useWineHandlesFunc } from "@/hook/useWineHandlesFunc";

export default function AddWine() {
  const router = useRouter();
  const { user } = useAuth();

  // Estado principal del vino
  const [wine, setWine] = useState<CreateWineRequest>({
    user_id: user?.id || "",
    name: "",
    grapes: [],
    type: "" as WineTypeKey,
    rating: 0,
    description: "",
    image: {
      url: "",
      file: undefined,
      preview: undefined,
    },
    region: "",
    vintage: "",
    price: "",
    winery: "",
    audio: {
      url: "",
      file: undefined,
      preview: undefined,
    },
  });

  const {
    isCameraOpen,
    openCamera,
    closeCamera,
    removeImage,
    capturePhoto,
    handleImageUpload,
    fileInputRef,
    videoRef,
    canvasRef,
    handleSubmit,
    isLoading,
  } = useWineHandleCUD(wine, setWine, "create");

  const {
    handleRatingChange,
    handleAddGrape,
    showCustomGrapeInput,
    setShowCustomGrapeInput,
    handleAddCustomGrape,
    customGrape,
    setCustomGrape,
    handleCustomGrapeKeyDown,
    handleRemoveGrape,
  } = useWineHandlesFunc(wine, setWine);

  // Detectar si es un dispositivo móvil
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  const handleCreateWine = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await handleSubmit(e);
    } catch (error) {
      console.error("Error al crear el vino:", error);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors mt-16">
        <button
          onClick={() => router.back()}
          className="p-4 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors flex items-center gap-1"
        >
          <ArrowLeft className="h-6 w-6 text-gray-600 dark:text-gray-400" />
          <span className="text-gray-600 dark:text-gray-400">Volver</span>
        </button>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="dark:text-white">Nuevo Vino</CardTitle>
              <CardDescription className="dark:text-gray-400">
                Completa los detalles para agregarlo a tu colección.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateWine} className="space-y-6">
                {/* Imagen */}
                <div className="space-y-2">
                  <Label htmlFor="image" className="dark:text-white">
                    Foto del Vino
                  </Label>

                  {wine.image.preview ? (
                    <div className="relative">
                      <img
                        src={wine.image.preview}
                        alt="Preview"
                        className="w-full h-64 object-cover rounded-lg border-2 border-gray-300 dark:border-gray-600"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="absolute top-2 right-2"
                        onClick={removeImage}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-center justify-center w-full">
                        <label
                          htmlFor="image"
                          className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
                        >
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" />
                            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                              <span className="font-semibold">
                                Haz click para subir
                              </span>{" "}
                              o arrastrá y soltá
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              PNG, JPG o JPEG (MAX. 10MB)
                            </p>
                          </div>
                          <input
                            ref={fileInputRef}
                            id="image"
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={handleImageUpload}
                          />
                        </label>
                      </div>

                      {isMobile && (
                        <div className="flex justify-center">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={openCamera}
                            className="flex items-center space-x-2 bg-[#8f4acd]/20 hover:bg-[#8f4acd]/30 dark:text-white border border-[#ab86ff]/50 p-5"
                          >
                            <Camera className="h-6 w-6" />
                            <span>Tomar foto con cámara</span>
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Nombre */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="dark:text-white">
                    Nombre del Vino *
                  </Label>
                  <Input
                    id="name"
                    value={wine.name}
                    onChange={(e) =>
                      setWine((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Ej: Catena Zapata Malbec"
                    required
                    className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>

                {/* Tipo de Vino */}
                <div className="space-y-2">
                  <Label htmlFor="type" className="dark:text-white">
                    Tipo de Vino *
                  </Label>
                  <Select
                    required
                    value={wine.type}
                    onValueChange={(type: WineTypeKey) =>
                      setWine((prev) => ({
                        ...prev,
                        type,
                        grapes: [],
                      }))
                    }
                  >
                    <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                      <SelectValue placeholder="Selecciona el tipo de vino" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
                      {Object.entries(WINE_TYPES).map(([key, value]) => (
                        <SelectItem
                          key={key}
                          value={key}
                          className="dark:text-white dark:focus:bg-gray-600"
                        >
                          {value.icon} {value.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Cepas */}
                <div className="space-y-2">
                  <Label htmlFor="grape" className="dark:text-white">
                    Cepas
                  </Label>
                  <div className="space-y-4">
                    {wine.grapes && wine.grapes.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {wine.grapes.map((grape) => (
                          <Badge
                            key={grape}
                            variant="secondary"
                            className="flex items-center gap-1"
                          >
                            {grape}
                            <button
                              type="button"
                              onClick={() => handleRemoveGrape(grape)}
                              className="ml-1 hover:text-red-500 transition-colors"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    )}

                    {showCustomGrapeInput ? (
                      <div className="flex gap-2">
                        <Input
                          value={customGrape}
                          onChange={(e) => setCustomGrape(e.target.value)}
                          onKeyDown={handleCustomGrapeKeyDown}
                          placeholder="Ingresa el nombre de la cepa"
                          className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                        <Button
                          type="button"
                          onClick={handleAddCustomGrape}
                          disabled={!customGrape.trim()}
                          size="icon"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                        <Button
                          type="button"
                          onClick={() => {
                            setShowCustomGrapeInput(false);
                            setCustomGrape("");
                          }}
                          variant="outline"
                          size="icon"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <Select
                        value=""
                        onValueChange={handleAddGrape}
                        disabled={(wine.grapes?.length || 0) >= 4 || !wine.type}
                      >
                        <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                          <SelectValue
                            placeholder={
                              !wine.type
                                ? "Selecciona primero el tipo de vino"
                                : (wine.grapes?.length || 0) >= 4
                                ? "Máximo 4 cepas"
                                : "Agregar cepa"
                            }
                          />
                        </SelectTrigger>
                        <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
                          {wine.type &&
                            WINE_TYPES[wine.type].grapes
                              .filter((grape) => !wine.grapes?.includes(grape))
                              .map((grape) => (
                                <SelectItem
                                  key={grape}
                                  value={grape}
                                  className="dark:text-white dark:focus:bg-gray-600"
                                >
                                  {grape}
                                </SelectItem>
                              ))}
                          <SelectItem
                            value="custom"
                            className="dark:text-white dark:focus:bg-gray-600"
                          >
                            ✨ Agregar otra cepa...
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                  {wine.type && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Cepas comunes para{" "}
                      {WINE_TYPES[wine.type].name.toLowerCase()}
                    </p>
                  )}
                </div>

                {/* Región */}
                <div className="space-y-2">
                  <Label htmlFor="region" className="dark:text-white">
                    Región
                  </Label>
                  <Input
                    id="region"
                    value={wine.region}
                    onChange={(e) =>
                      setWine((prev) => ({ ...prev, region: e.target.value }))
                    }
                    placeholder="Ej: Mendoza, Argentina"
                    className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>

                {/* Bodega */}
                <div className="space-y-2">
                  <Label htmlFor="winery" className="dark:text-white">
                    Bodega
                  </Label>
                  <Input
                    id="winery"
                    value={wine.winery}
                    onChange={(e) =>
                      setWine((prev) => ({ ...prev, winery: e.target.value }))
                    }
                    placeholder="Ej: Catena Zapata"
                    className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>

                {/* Cosecha */}
                <div className="space-y-2">
                  <Label htmlFor="vintage" className="dark:text-white">
                    Cosecha
                  </Label>
                  <Input
                    id="vintage"
                    value={wine.vintage}
                    onChange={(e) =>
                      setWine((prev) => ({ ...prev, vintage: e.target.value }))
                    }
                    placeholder="Ej: 2021"
                    className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>

                {/* Precio */}
                <div className="space-y-2">
                  <Label htmlFor="price" className="dark:text-white">
                    Precio
                  </Label>
                  <Input
                    id="price"
                    value={wine.price}
                    onChange={(e) =>
                      setWine((prev) => ({ ...prev, price: e.target.value }))
                    }
                    placeholder="Ej: $5000"
                    className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>

                {/* Puntaje */}
                <div className="space-y-2">
                  <Label className="dark:text-white">Puntaje * (0-10)</Label>
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <Input
                        type="text"
                        value={wine.rating || ""}
                        onChange={(e) => handleRatingChange(e)}
                        placeholder="8.5"
                        className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        required
                      />
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Ingresa un número del 0 al 10 (ej: 8.5, 9, 7.2)
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400/50 text-yellow-400 relative -top-[2px]" />
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400 min-w-[60px]">
                        {wine.rating ? `${wine.rating}/10` : "0/10"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Audio */}
                <div className="space-y-2">
                  <Label htmlFor="audio" className="dark:text-white">
                    Audio
                  </Label>
                  <AudioBox
                    setAudio={(audio) =>
                      setWine((prev) => ({
                        ...prev,
                        audio: {
                          url: "",
                          file: audio || undefined,
                          preview: undefined,
                        },
                      }))
                    }
                  />
                </div>

                {/* Descripción */}
                <div className="space-y-2">
                  <Label htmlFor="description" className="dark:text-white">
                    Descripción
                  </Label>
                  <Textarea
                    id="description"
                    value={wine.description}
                    onChange={(e) =>
                      setWine((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Describe las características del vino, notas de cata, maridajes, etc."
                    className="min-h-[100px] dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>

                {/* Botones */}
                <div className="flex space-x-4 pt-4">
                  <Link href="/dashboard" className="flex-1">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      Cancelar
                    </Button>
                  </Link>
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={
                      isLoading ||
                      !wine.rating ||
                      wine.rating === "" ||
                      !wine.name ||
                      !wine.type ||
                      !wine.grapes ||
                      wine.grapes.length === 0
                    }
                  >
                    {isLoading ? "Guardando..." : "Guardar Vino"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Modal de Cámara */}
        <Dialog open={isCameraOpen} onOpenChange={closeCamera}>
          <DialogContent className="max-w-md w-full mx-4 dark:bg-gray-800 dark:border-gray-700">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2 dark:text-white">
                <Camera className="h-5 w-5" />
                <span>Tomar Foto</span>
              </DialogTitle>
              <DialogDescription className="dark:text-gray-400">
                Posiciona la botella en el centro y toca el botón para capturar
                la foto.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="relative bg-black rounded-lg overflow-hidden">
                <video
                  ref={videoRef}
                  className="w-full h-64 object-cover"
                  autoPlay
                  playsInline
                  muted
                />

                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="border-2 border-white border-dashed rounded-lg w-48 h-48 opacity-50"></div>
                </div>
              </div>

              <canvas ref={canvasRef} className="hidden" />

              <div className="flex space-x-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeCamera}
                  className="flex-1 dark:border-gray-600 dark:text-gray-300"
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancelar
                </Button>
                <Button
                  type="button"
                  onClick={capturePhoto}
                  className="flex-1 bg-purple-600 hover:bg-purple-700"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  Capturar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <Toaster />
    </>
  );
}
