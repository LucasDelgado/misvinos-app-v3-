import { useEffect, useState } from "react"
import { Button } from "../ui/button"
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog"

import { Dialog } from "../ui/dialog"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { useApp } from "@/context/AppContext"

interface WineCategory {
    id: string
    name: string
    displayName: string
    color: string
    icon: string
    isDefault: boolean
  }
  // Colores disponibles para las categorías
const availableColors = [
    { name: "Rojo", value: "bg-red-500" },
    { name: "Amarillo", value: "bg-yellow-400" },
    { name: "Verde", value: "bg-green-500" },
    { name: "Azul", value: "bg-blue-500" },
    { name: "Púrpura", value: "bg-purple-500" },
    { name: "Rosa", value: "bg-pink-500" },
    { name: "Naranja", value: "bg-orange-500" },
    { name: "Índigo", value: "bg-indigo-500" },
    { name: "Gris", value: "bg-gray-500" },
  ]
  
  // Iconos disponibles para las categorías
  const availableIcons = ["🍷", "🥂", "🍾", "🍇", "🥃", "🍸", "🍹", "🧊", "⭐", "💎"]
  

export const CategoryEditModal = ({ isOpen, onOpenChange, editingCategory, onEditCategory }: { isOpen: boolean, onOpenChange: (open: boolean) => void, editingCategory: WineCategory | null, onEditCategory: (category: WineCategory | null) => void }) => {
    const isEditingCategory = editingCategory !== null
    const { wineCategories, updateWineCategories } = useApp()
    const [newCategory, setNewCategory] = useState({
        id: "",
        name: "",
        displayName: "",
        color: "bg-purple-500",
        icon: "🍷",
        isDefault: false,
    })

    useEffect(() => {
        if (editingCategory) {
            setNewCategory(editingCategory)
        } else {
            setNewCategory({
                id: "",
                name: "",
                displayName: "",
                color: "bg-purple-500",
                icon: "🍷",
                isDefault: false,
            })
        }
    }, [editingCategory])

    const handleSaveCategory = () => {
        if (!newCategory.name || !newCategory.displayName) return

        const categoryId = newCategory.name.toLowerCase().replace(/\s+/g, "-")
        newCategory.id = categoryId

        if (isEditingCategory) {
            updateWineCategories(wineCategories.map((category) => category.id === editingCategory?.id ? newCategory : category))
        } else {
            updateWineCategories([...wineCategories, newCategory])
        }
        setNewCategory({
            id: "",
            name: "",
            displayName: "",
            color: "bg-purple-500",
            icon: "🍷",
            isDefault: false,
        })
        onEditCategory(null)
        onOpenChange(false)
    }

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-md max-h-[90vh] overflow-hidden dark:bg-gray-800 dark:border-gray-700">
                <DialogHeader>
                    <DialogTitle className="dark:text-white">
                        {isEditingCategory ? "Editar Categoría" : "Nueva Categoría de Vino"}
                    </DialogTitle>
                    <DialogDescription className="dark:text-gray-400">
                    {isEditingCategory
                        ? "Modifica los detalles de la categoría."
                        : "Crea una nueva categoría para organizar tus vinos."}
                    </DialogDescription>
                </DialogHeader>

        <div className="overflow-y-auto max-h-[60vh] px-1">
            <div className="space-y-4 py-4">
            <div className="space-y-2">
                <Label htmlFor="category-name" className="dark:text-white">
                Nombre interno *
                </Label>
                <Input
                id="category-name"
                value={newCategory.name}
                onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                placeholder="ej: rosado, espumante"
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                disabled={isEditingCategory}
                />
                <p className="text-xs text-gray-500 dark:text-gray-400">
                Este será el identificador interno (no se puede cambiar después)
                </p>
            </div>

            <div className="space-y-2">
                <Label htmlFor="category-display" className="dark:text-white">
                Nombre para mostrar *
                </Label>
                <Input
                id="category-display"
                value={newCategory.displayName}
                onChange={(e) => setNewCategory({ ...newCategory, displayName: e.target.value })}
                placeholder="ej: Vinos Rosados, Vinos Espumantes"
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
            </div>

            <div className="space-y-2">
                <Label className="dark:text-white">Color</Label>
                <div className="grid grid-cols-3 gap-2">
                {availableColors.map((color) => (
                    <button
                    key={color.value}
                    type="button"
                    onClick={() => setNewCategory({ ...newCategory, color: color.value })}
                    className={`p-3 rounded-lg border-2 transition-all ${
                        newCategory.color === color.value
                        ? "border-purple-500 ring-2 ring-purple-200"
                        : "border-gray-300 dark:border-gray-600"
                    }`}
                    >
                    <div className={`w-6 h-6 ${color.value} rounded-full mx-auto mb-1`}></div>
                    <span className="text-xs dark:text-white">{color.name}</span>
                    </button>
                ))}
                </div>
            </div>

            <div className="space-y-2">
                <Label className="dark:text-white">Icono</Label>
                <div className="grid grid-cols-5 gap-2">
                {availableIcons.map((icon) => (
                    <button
                    key={icon}
                    type="button"
                    onClick={() => setNewCategory({ ...newCategory, icon })}
                    className={`p-3 rounded-lg border-2 transition-all ${
                        newCategory.icon === icon
                        ? "border-purple-500 ring-2 ring-purple-200"
                        : "border-gray-300 dark:border-gray-600"
                    }`}
                    >
                    <span className="text-2xl">{icon}</span>
                    </button>
                ))}
                </div>
            </div>

            <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm font-medium dark:text-white mb-2">Vista previa:</p>
                <div className="flex items-center space-x-2">
                <div className={`w-4 h-4 ${newCategory.color} rounded-full`}></div>
                <span className="dark:text-white">{newCategory.displayName || "Nombre de la categoría"}</span>
                <span className="text-lg">{newCategory.icon}</span>
                </div>
            </div>
            </div>
        </div>

        <DialogFooter className="border-t dark:border-gray-700 pt-4 mt-4">
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancelar
                </Button>
                <Button onClick={handleSaveCategory} disabled={!newCategory.name || !newCategory.displayName}>
                {isEditingCategory ? "Guardar Cambios" : "Crear Categoría"}
                </Button>
            </DialogFooter>
            </DialogContent>
        </Dialog>
  )
}