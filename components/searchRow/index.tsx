import { Input } from "@/components/ui/input"
import { Plus, Search, LayoutGrid, List } from "lucide-react"
import { Button } from "../ui/button"
import Link from "next/link"
import { useApp } from "@/context/AppContext"

export const SearchRow = () => {
    const { searchTerm, setSearchTerm, userPreferences, updateUserPreferences } = useApp()
    const viewMode = userPreferences.viewMode
    const setViewMode = (mode: "grid" | "list") => {
        updateUserPreferences({ ...userPreferences, viewMode: mode })
    }

    return (
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar por nombre, cepa o colección..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-[42px] dark:bg-gray-800 dark:border-gray-600 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex border rounded-lg p-1 bg-white dark:bg-gray-800 dark:border-gray-600">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="px-3"
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="px-3"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            <Link href="/dashboard/add-wine" className="hidden sm:block">
              <Button className="w-full sm:w-auto">
                <Plus className="h-4 w-4 mr-2" />
                Agregar Vino
              </Button>
            </Link>
          </div>
        </div>
    )
}