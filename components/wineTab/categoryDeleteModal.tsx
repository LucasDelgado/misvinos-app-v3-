import { useApp } from "@/context/AppContext"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "../ui/alert-dialog"

interface WineCategory {
    id: string
    name: string
    displayName: string
    color: string
    icon: string
    isDefault: boolean
}

export const CategoryDeleteModal = ({ isOpen, onOpenChange, selectedCategory, onEditCategory }: { isOpen: boolean, onOpenChange: (open: boolean) => void, selectedCategory: WineCategory | null, onEditCategory: (category: WineCategory | null) => void }) => {
    const { wineCategories, updateWineCategories } = useApp()

    const handleDeleteCategory = () => {
        if (selectedCategory) {
            updateWineCategories(wineCategories.filter((category) => category.id !== selectedCategory.id))
        }
        onEditCategory(null)
        onOpenChange(false)
    }
    return (
        <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
            <AlertDialogContent className="dark:bg-gray-800 dark:border-gray-700">
            <AlertDialogHeader>
                <AlertDialogTitle className="dark:text-white">¿Estás seguro?</AlertDialogTitle>
                <AlertDialogDescription className="dark:text-gray-400">
                Esta acción eliminará la categoría permanentemente. Los vinos de esta categoría no se eliminarán, pero
                perderán su clasificación.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel className="dark:border-gray-600 dark:text-gray-300">Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={handleDeleteCategory} className="bg-red-600 hover:bg-red-700">
                Sí, eliminar
                </AlertDialogAction>
            </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}