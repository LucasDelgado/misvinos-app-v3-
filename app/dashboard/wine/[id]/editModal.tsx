/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { Wine } from "@/types/wine";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Star, Plus, X } from "lucide-react";
import { WINE_TYPES } from "@/types/wine";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface EditModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  wine: Wine;
  onSave: (wine: Wine) => void;
}

export const EditModal = ({
  isOpen,
  onOpenChange,
  wine,
  onSave,
}: EditModalProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [showCustomGrapeInput, setShowCustomGrapeInput] = useState(false);
  const [customGrape, setCustomGrape] = useState("");
  const [editForm, setEditForm] = useState({
    ...wine,
    name: wine?.name || "",
    winery: wine?.winery || "",
    rating: wine?.rating || "",
    grapes: wine?.grapes || [],
    type: wine?.type || "",
    region: wine?.region || "",
    vintage: wine?.vintage || "",
    price: wine?.price || "",
    description: wine?.description || "",
  });
  const [editRating, setEditRating] = useState(wine?.rating?.toString() || "");
  // const [editImagePreview, setEditImagePreview] = useState<string | null>(
  //   wine?.image || null
  // );

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const updatedWine: Wine = {
        ...wine,
        ...editForm,
        rating: Number.parseFloat(editRating),
        // image: editImagePreview || wine.image,
      };

      onSave(updatedWine);
      onOpenChange(false);
    } catch (error) {
      console.error("Error al actualizar el vino:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const file = e.target.files?.[0];
  //   if (file) {
  //     const reader = new FileReader();
  //     reader.onload = (e) => {
  //       setEditImagePreview(e.target?.result as string);
  //     };
  //     reader.readAsDataURL(file);
  //   }
  // };

  const handleRatingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "") {
      setEditRating("");
      return;
    }

    // Validar el formato del número (permitir números enteros y decimales hasta 1 decimal)
    const regex = /^\d*\.?\d{0,1}$/;
    if (regex.test(value)) {
      const numValue = parseFloat(value);
      if (!isNaN(numValue) && numValue >= 0 && numValue <= 10) {
        setEditRating(value);
      }
    }
  };

  const handleAddGrape = (grape: string) => {
    if (grape === "custom") {
      setShowCustomGrapeInput(true);
      return;
    }

    if (!editForm.grapes?.includes(grape)) {
      setEditForm((prev) => ({
        ...prev,
        grapes: [...(prev.grapes || []), grape],
      }));
    }
  };

  const handleAddCustomGrape = () => {
    if (customGrape.trim() && !editForm.grapes?.includes(customGrape.trim())) {
      setEditForm((prev) => ({
        ...prev,
        grapes: [...(prev.grapes || []), customGrape.trim()],
      }));
      setCustomGrape("");
      setShowCustomGrapeInput(false);
    }
  };

  const handleCustomGrapeKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddCustomGrape();
    }
  };

  const handleRemoveGrape = (grape: string) => {
    setEditForm((prev) => ({
      ...prev,
      grapes: prev.grapes?.filter((g) => g !== grape) || [],
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
          <DialogContent className="sm:max-w-[500px] p-0 h-[95vh] sm:h-auto sm:max-h-[95vh] overflow-scroll">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col h-full"
            >
              <div className="shrink-0 px-6 pt-6">
                <DialogHeader>
                  <DialogTitle className="dark:text-white">
                    Editar Vino
                  </DialogTitle>
                  <DialogDescription className="dark:text-gray-400">
                    Modifica los detalles del vino
                  </DialogDescription>
                </DialogHeader>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
                <form onSubmit={handleEditSubmit} className="space-y-6">
                  {/* Imagen */}
                  {/* <div className="space-y-2">
                    <Label htmlFor="edit-image" className="dark:text-white">
                      Foto del Vino
                    </Label>
                    <div className="flex items-center justify-center w-full">
                      <label
                        htmlFor="edit-image"
                        className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
                      >
                        {editImagePreview ? (
                          <img
                            src={editImagePreview || "/image2.png"}
                            alt="Preview"
                            className="w-full h-full object-contain rounded-lg"
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" />
                            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                              <span className="font-semibold">
                                Haz clic para subir
                              </span>{" "}
                              o arrastra y suelta
                            </p>
                          </div>
                        )}
                        <input
                          id="edit-image"
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={handleImageUpload}
                        />
                      </label>
                    </div>
                  </div> */}

                  {/* Nombre */}
                  <div className="space-y-2">
                    <Label htmlFor="edit-name" className="dark:text-white">
                      Nombre del Vino *
                    </Label>
                    <Input
                      id="edit-name"
                      value={editForm.name}
                      onChange={(e) =>
                        setEditForm({ ...editForm, name: e.target.value })
                      }
                      className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      required
                    />
                  </div>

                  {/* Bodega */}
                  <div className="space-y-2">
                    <Label htmlFor="edit-winery" className="dark:text-white">
                      Bodega
                    </Label>
                    <Input
                      id="edit-winery"
                      value={editForm.winery}
                      onChange={(e) =>
                        setEditForm({ ...editForm, winery: e.target.value })
                      }
                      className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
                    {/* Tipo de Vino */}
                    <div className="space-y-2">
                      <Label htmlFor="edit-type" className="dark:text-white">
                        Tipo de Vino *
                      </Label>
                      <Select
                        value={editForm.type}
                        onValueChange={(
                          value:
                            | "tinto"
                            | "blanco"
                            | "rosado"
                            | "espumoso"
                            | "dulce"
                        ) =>
                          setEditForm((prev) => ({
                            ...prev,
                            type: value,
                            grapes: [],
                          }))
                        }
                      >
                        <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                          <SelectValue />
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
                    <div className="space-y-2 col-span-2">
                      <Label htmlFor="grape" className="dark:text-white">
                        Cepas
                      </Label>
                      <div className="space-y-4">
                        {editForm.grapes && editForm.grapes.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {editForm.grapes.map((grape) => (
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
                            disabled={
                              (editForm.grapes?.length || 0) >= 4 ||
                              !editForm.type
                            }
                          >
                            <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                              <SelectValue
                                placeholder={
                                  !editForm.type
                                    ? "Selecciona primero el tipo de vino"
                                    : (editForm.grapes?.length || 0) >= 4
                                    ? "Máximo 4 cepas"
                                    : "Agregar cepa"
                                }
                              />
                            </SelectTrigger>
                            <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
                              {editForm.type &&
                                WINE_TYPES[editForm.type].grapes
                                  .filter(
                                    (grape) => !editForm.grapes?.includes(grape)
                                  )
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
                      {editForm.type && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Cepas comunes para{" "}
                          {WINE_TYPES[editForm.type].name.toLowerCase()}
                        </p>
                      )}
                    </div>

                    {/* Región */}
                    <div className="space-y-2">
                      <Label htmlFor="edit-region" className="dark:text-white">
                        Región
                      </Label>
                      <Input
                        id="edit-region"
                        value={editForm.region}
                        onChange={(e) =>
                          setEditForm({ ...editForm, region: e.target.value })
                        }
                        className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      />
                    </div>

                    {/* Añada */}
                    <div className="space-y-2">
                      <Label htmlFor="edit-vintage" className="dark:text-white">
                        Añada
                      </Label>
                      <Input
                        id="edit-vintage"
                        value={editForm.vintage}
                        onChange={(e) =>
                          setEditForm({ ...editForm, vintage: e.target.value })
                        }
                        className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      />
                    </div>

                    {/* Precio */}
                    <div className="space-y-2">
                      <Label htmlFor="edit-price" className="dark:text-white">
                        Precio
                      </Label>
                      <Input
                        id="edit-price"
                        value={editForm.price}
                        onChange={(e) =>
                          setEditForm({ ...editForm, price: e.target.value })
                        }
                        className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="$45.000"
                      />
                    </div>
                  </div>

                  {/* Puntuación */}
                  <div className="space-y-2">
                    <Label className="dark:text-white">Puntaje * (0-10)</Label>
                    <div className="flex flex-col-2 gap-6 items-start sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                      <div className="flex-1">
                        <Input
                          type="text"
                          value={editRating}
                          onChange={handleRatingChange}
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
                          <Star className="h-5 w-5 fill-yellow-400/50 text-yellow-400 relative -top-[1px]" />
                        </div>
                        <span className="text-sm min-w-[60px]">
                          {editRating}
                          <span className="text-[11px] text-gray-400 dark:text-gray-500 text-bottom relative left-[2px]">
                            /10
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Descripción */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="edit-description"
                      className="dark:text-white"
                    >
                      Descripción
                    </Label>
                    <Textarea
                      id="edit-description"
                      value={editForm.description}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          description: e.target.value,
                        })
                      }
                      className="min-h-[100px] dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      placeholder="Describe las características del vino..."
                    />
                  </div>
                </form>
              </div>

              <div className="shrink-0 px-6 py-4 border-t dark:border-gray-700 bg-white dark:bg-gray-800">
                <Button
                  type="submit"
                  onClick={handleEditSubmit}
                  disabled={
                    isLoading ||
                    !editForm.rating ||
                    editForm.rating === "" ||
                    !editForm.name ||
                    !editForm.type ||
                    !editForm.grapes ||
                    editForm.grapes.length === 0
                  }
                  className="w-full"
                >
                  {isLoading ? "Guardando..." : "Guardar Cambios"}
                </Button>
              </div>
            </motion.div>
          </DialogContent>
        </Dialog>
      )}
    </AnimatePresence>
  );
};
