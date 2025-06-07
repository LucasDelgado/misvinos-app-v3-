import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import {
  Star,
  Wine,
  BarChart3,
  ChevronDown,
  Trophy,
  ThumbsDown,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const BoxCollection = () => {
  const { userPreferences, wines } = useApp();
  const [isStatsOpen, setIsStatsOpen] = useState(userPreferences.statsOpen);

  useEffect(() => {
    setIsStatsOpen(userPreferences.statsOpen);
  }, [userPreferences.statsOpen]);

  type WineCategory = {
    id: string;
    name: string;
    displayName: string;
    color: string;
    icon: string;
    isDefault: boolean;
  };
  const defaultCategories: WineCategory[] = [
    {
      id: "tinto",
      name: "tinto",
      displayName: "Vinos Tintos",
      color: "bg-red-500",
      icon: "🍷",
      isDefault: true,
    },
    {
      id: "blanco",
      name: "blanco",
      displayName: "Vinos Blancos",
      color: "bg-yellow-400",
      icon: "🥂",
      isDefault: true,
    },
  ];

  // Calcular estadísticas
  const stats = useMemo(() => {
    if (wines === null)
      return {
        totalWines: 0,
        redWines: 0,
        whiteWines: 0,
        averageRating: 0,
        topWines: [],
        bottomWines: [],
        showOnlyWorst: false,
      };

    const totalWines = wines.length;
    const redWines = wines.filter((w) => w.type === "tinto").length;
    const whiteWines = wines.filter((w) => w.type === "blanco").length;
    const averageRating =
      wines.length > 0
        ? Number(
            (
              wines.reduce((acc, w) => acc + Number(w.rating), 0) / wines.length
            ).toFixed(1)
          )
        : 0;

    // Ordenar vinos por rating para obtener top y bottom
    const sortedWines = [...wines].sort(
      (a, b) => Number(b.rating) - Number(a.rating)
    );
    const topWines = sortedWines.slice(0, 3);
    // Si hay menos de 6 vinos, solo mostrar el peor
    const bottomWines =
      totalWines < 6 ? sortedWines.slice(-1) : sortedWines.slice(-3).reverse();

    return {
      totalWines,
      redWines,
      whiteWines,
      averageRating,
      topWines,
      bottomWines,
      showOnlyWorst: totalWines < 6,
    };
  }, [wines]);

  return (
    <Card className="mb-8 dark:bg-gray-800 dark:border-gray-700 shadow-lg">
      <div>
        <div
          onClick={() => setIsStatsOpen(!isStatsOpen)}
          className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors rounded-t-lg"
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <BarChart3 className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                    Estadísticas de la Colección
                  </CardTitle>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="dark:bg-gray-700">
                  {stats.totalWines} vinos
                </Badge>
                <motion.div
                  animate={{ rotate: isStatsOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                </motion.div>
              </div>
            </div>
          </CardHeader>
        </div>

        <AnimatePresence initial={false}>
          {isStatsOpen && (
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
              <CardContent className="pt-0 mt-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="dark:bg-gray-700 dark:border-gray-600 border-2  border-gray-200 dark:border-gray-600">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium dark:text-white">
                        Total de Vinos
                      </CardTitle>
                      <Wine className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold dark:text-white">
                        {stats.totalWines}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        En tu colección
                      </p>
                    </CardContent>
                  </Card>

                  {defaultCategories.map((category) => (
                    <Card
                      key={category.id}
                      className="dark:bg-gray-700 dark:border-gray-600 border-2  border-gray-200 dark:border-gray-600"
                    >
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium dark:text-white">
                          {category.displayName}
                        </CardTitle>
                        <div
                          className={`w-4 h-4 ${category.color} rounded-full`}
                        ></div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold dark:text-white">
                          {category.id === "tinto"
                            ? stats.redWines
                            : stats.whiteWines}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          En tu colección
                        </p>
                      </CardContent>
                    </Card>
                  ))}

                  <Card className="dark:bg-gray-700 dark:border-gray-600 border-2  border-gray-200 dark:border-gray-600">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium dark:text-white">
                        Puntuación Promedio
                      </CardTitle>
                      <Star className="h-4 w-4 fill-yellow-400/50 text-yellow-400" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold dark:text-white">
                        {stats.averageRating}
                      </div>
                      <p className="text-xs text-muted-foreground">De 10</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Top Vinos y Peor Vino */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
                  {/* Top 3 Vinos */}
                  <Card className="dark:bg-gray-700 dark:border-gray-600 border-2 border-gray-200 dark:border-gray-600">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <div>
                        <CardTitle className="text-sm font-medium dark:text-white">
                          Top 3
                        </CardTitle>
                        <CardDescription className="text-xs dark:text-gray-400">
                          Los mejores calificados
                        </CardDescription>
                      </div>
                      <Trophy className="h-5 w-5 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {stats.topWines.map((wine, index) => (
                          <div
                            key={wine.id}
                            className="flex items-center justify-between bg-gray-50 dark:bg-gray-600/50 p-2 rounded-lg"
                          >
                            <div className="flex items-center space-x-2">
                              <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                                #{index + 1}
                              </span>
                              <span className="text-sm font-medium dark:text-white">
                                {wine.name}
                              </span>
                            </div>
                            <div className="flex items-center">
                              <Star className="h-4 w-4 fill-yellow-400/50 text-yellow-400 mr-1" />
                              <span className="text-sm font-medium dark:text-white">
                                {wine.rating}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Vinos con menor puntuación */}
                  <Card className="dark:bg-gray-700 dark:border-gray-600 border-2 border-gray-200 dark:border-gray-600">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <div>
                        <CardTitle className="text-sm font-medium dark:text-white">
                          {stats.showOnlyWorst
                            ? "Menor Puntuación"
                            : "Con Menor Puntuación"}
                        </CardTitle>
                        <CardDescription className="text-xs dark:text-gray-400">
                          {stats.showOnlyWorst
                            ? "El vino con menor puntaje"
                            : "Oportunidades de mejora"}
                        </CardDescription>
                      </div>
                      <ThumbsDown className="h-5 w-5 text-red-500" />
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {stats.bottomWines.map((wine, index) => (
                          <div
                            key={wine.id}
                            className="flex items-center justify-between bg-gray-50 dark:bg-gray-600/50 p-2 rounded-lg"
                          >
                            <div className="flex items-center space-x-2">
                              <span className="text-sm font-medium text-red-500 dark:text-red-400">
                                {stats.showOnlyWorst ? "Peor" : `#${3 - index}`}
                              </span>
                              <span className="text-sm font-medium dark:text-white">
                                {wine.name}
                              </span>
                            </div>
                            <div className="flex items-center">
                              <Star className="h-4 w-4 fill-yellow-400/50 text-yellow-400" />
                              <span className="text-sm font-medium dark:text-white">
                                {wine.rating}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
};
