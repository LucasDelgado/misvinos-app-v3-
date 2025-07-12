import { Plus, Wine } from "lucide-react";
import { Button } from "../ui/button";
import { useApp } from "@/context/AppContext";
import { WineCard } from "./wineCard";
import { WineTableRow } from "./wineTableRow";
import Link from "next/link";
import type { Wine as WineType } from "@/types/wine";
import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export const WineContent = () => {
  const { searchTerm, wineCategories, userPreferences, wines, isLoadingWines } =
    useApp();

  const [collapsed, setCollapsed] = useState<{ [key: string]: boolean }>({});

  // Filtrar vinos por búsqueda y categoría activa
  const filteredWines = wines?.filter((wine: WineType) => {
    const matchesSearch =
      wine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      wine.grapes.some((grape: string) =>
        grape.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesCategory =
      userPreferences.wineType === "todos" ||
      wine.type === userPreferences.wineType;

    return matchesSearch && matchesCategory;
  });

  if (isLoadingWines) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 dark:border-purple-400" />
      </div>
    );
  }

  if (filteredWines?.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-full p-6 mb-6">
          <Wine className="h-16 w-16 text-purple-600 dark:text-purple-400" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
          No se encontraron vinos
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-center max-w-md mb-8">
          {searchTerm
            ? "No encontramos vinos que coincidan con tu búsqueda. Intenta con otros términos o agrega un nuevo vino a tu colección."
            : `No tienes vinos ${
                userPreferences.wineType === "todos"
                  ? "en tu colección"
                  : `de tipo "${
                      wineCategories.find(
                        (c) => c.id === userPreferences.wineType
                      )?.displayName
                    }" en tu colección`
              }.`}
        </p>
        <Link href="/dashboard/add-wine" className="hidden sm:block">
          <Button className="w-full sm:w-auto">
            <Plus className="h-4 w-4 mr-2" />
            Agregar Vino
          </Button>
        </Link>
      </div>
    );
  }

  const renderWineGroup = (wines: WineType[], type?: string) => {
    const winesInGroup = type
      ? wines.filter((w: WineType) => w.type === type)
      : wines;
    if (winesInGroup.length === 0) return null;

    const category = type ? wineCategories.find((c) => c.id === type) : null;
    const isCollapsed = collapsed[type ?? ""] ?? false;

    return (
      <Card
        key={type}
        className="space-y-0 mb-4 dark:bg-gray-800 dark:border-gray-700 py-0"
      >
        {category && (
          <button
            type="button"
            className="w-full text-left flex items-center gap-2 px-4 py-3 focus:outline-none hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-t-lg"
            onClick={() =>
              setCollapsed((prev) => ({
                ...prev,
                [type ?? ""]: !isCollapsed,
              }))
            }
          >
            <CardHeader className="flex flex-row items-center justify-between w-full p-0">
              <div className="flex items-center gap-2">
                <div
                  className={`w-3 h-3 rounded-full`}
                  style={{ backgroundColor: category.color, opacity: 0.8 }}
                ></div>
                <CardTitle className="text-xl font-semibold text-gray-900 dark:text-white">
                  {category.displayName}
                </CardTitle>
              </div>
              <motion.div
                animate={{ rotate: isCollapsed ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="ml-2"
              >
                <ChevronDown className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              </motion.div>
            </CardHeader>
          </button>
        )}
        <AnimatePresence initial={false}>
          {!isCollapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: "auto",
                opacity: 1,
                transition: {
                  height: { duration: 0.3 },
                  opacity: { duration: 0.2, delay: 0.1 },
                },
              }}
              exit={{
                height: 0,
                opacity: 0,
                transition: {
                  height: { duration: 0.3 },
                  opacity: { duration: 0.2 },
                },
              }}
              style={{ overflow: "hidden" }}
            >
              <CardContent className="pt-0 pb-6 px-0 md:px-6">
                {userPreferences.viewMode === "grid" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {winesInGroup.map((wine: WineType) => (
                      <div
                        key={wine.id}
                        className="animate-in fade-in-0 duration-300"
                      >
                        <WineCard wine={wine} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-700">
                    <div className="overflow-x-auto border-b relative md:w-full w-[101%]">
                      <table className="w-full">
                        <thead className="bg-gray-50 dark:bg-gray-700 border-b dark:border-gray-600">
                          <tr>
                            <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white hidden md:table-cell sticky left-0 bg-gray-50 dark:bg-gray-700 min-w-[100px]"></th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white min-w-[150px]">
                              Nombre
                            </th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white min-w-[150px]">
                              Cepa
                            </th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white min-w-[250px]">
                              Descripción
                            </th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white sticky right-0 bg-gray-50 dark:bg-gray-700">
                              Rank
                            </th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white hidden md:table-cell">
                              Fecha
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                          {winesInGroup.map((wine: WineType) => (
                            <WineTableRow key={wine.id} wine={wine} />
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    );
  };

  if (userPreferences.wineType === "todos") {
    return (
      <div className="space-y-8">
        {wineCategories.map((category) =>
          renderWineGroup(
            filteredWines?.filter((w: WineType) => w.type === category.id) ||
              [],
            category.id
          )
        )}
      </div>
    );
  }

  return renderWineGroup(filteredWines || [], userPreferences.wineType);
};
