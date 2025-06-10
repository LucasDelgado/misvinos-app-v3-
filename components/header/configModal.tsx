"use client";

import { LayoutGrid, List, Settings } from "lucide-react";
import {
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { DialogContent } from "../ui/dialog";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { useApp } from "@/context/AppContext";

type ConfigModalProps = {
  isSettingsModalOpen: boolean;
  setIsSettingsModalOpen: (open: boolean) => void;
};

export const ConfigModal = ({
  isSettingsModalOpen,
  setIsSettingsModalOpen,
}: ConfigModalProps) => {
  const { userPreferences, updateUserPreferences, wineCategories } = useApp();
  const [tempPreferences, setTempPreferences] = useState(userPreferences);

  // Actualizar tempPreferences cuando cambien las userPreferences
  useEffect(() => {
    setTempPreferences(userPreferences);
  }, [userPreferences]);

  const handleSavePreferences = () => {
    updateUserPreferences(tempPreferences);
    if (typeof window !== "undefined") {
      localStorage.setItem("userPreferences", JSON.stringify(tempPreferences));
    }
    setIsSettingsModalOpen(false);
  };

  const handleCancelPreferences = () => {
    setTempPreferences(userPreferences);
    setIsSettingsModalOpen(false);
  };

  return (
    <Dialog open={isSettingsModalOpen} onOpenChange={setIsSettingsModalOpen}>
      <DialogContent className="max-w-md dark:bg-gray-800 dark:border-gray-700">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 dark:text-white">
            <Settings className="h-5 w-5" />
            <span>Configuración</span>
          </DialogTitle>
          <DialogDescription className="dark:text-gray-400">
            Personaliza tus preferencias por defecto para una mejor experiencia.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium dark:text-white">
              Estadísticas de la Colección
            </Label>
            <div className="flex items-center justify-between">
              <Label
                htmlFor="stats-default"
                className="text-sm text-gray-600 dark:text-gray-400"
              >
                Mostrar estadísticas expandidas por defecto
              </Label>
              <Switch
                id="stats-default"
                checked={tempPreferences.statsOpen}
                onCheckedChange={(checked) =>
                  setTempPreferences({ ...tempPreferences, statsOpen: checked })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium dark:text-white">
              Tipo de vino por defecto
            </Label>
            <Select
              value={tempPreferences.wineType}
              onValueChange={(value) =>
                setTempPreferences({ ...tempPreferences, wineType: value })
              }
            >
              <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
                {wineCategories.map((category) => (
                  <SelectItem
                    key={category.id}
                    value={category.id}
                    className="dark:text-white dark:focus:bg-gray-600"
                  >
                    {category.icon} {category.displayName}
                  </SelectItem>
                ))}
                <SelectItem
                  value="todos"
                  className="dark:text-white dark:focus:bg-gray-600"
                >
                  🍾 Todos los vinos
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium dark:text-white">
              Vista por defecto
            </Label>
            <Select
              value={tempPreferences.viewMode}
              onValueChange={(value: "grid" | "list") =>
                setTempPreferences({ ...tempPreferences, viewMode: value })
              }
            >
              <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
                <SelectItem
                  value="grid"
                  className="dark:text-white dark:focus:bg-gray-600"
                >
                  <div className="flex items-center space-x-2">
                    <LayoutGrid className="h-4 w-4" />
                    <span>Vista en cuadrícula</span>
                  </div>
                </SelectItem>
                <SelectItem
                  value="list"
                  className="dark:text-white dark:focus:bg-gray-600"
                >
                  <div className="flex items-center space-x-2">
                    <List className="h-4 w-4" />
                    <span>Vista en lista</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            className="mt-4 md:mt-0 "
            onClick={handleCancelPreferences}
          >
            Cancelar
          </Button>
          <Button onClick={handleSavePreferences}>Guardar Preferencias</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
