"use client";

import { WINE_TYPES, Wine } from "@/types/wine";
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { getUserWines } from "@/repository/sql";
import { useAuth } from "@/context/AuthContext";

type UserPreferences = {
  statsOpen: boolean;
  wineType: string;
  viewMode: "grid" | "list";
};

type WineCategory = {
  id: string;
  name: string;
  displayName: string;
  color: string;
  icon: string;
  isDefault: boolean;
};

const defaultPreferences: UserPreferences = {
  statsOpen: true,
  wineType: "tinto",
  viewMode: "grid",
};

interface AppContextType {
  // User preferences
  userPreferences: UserPreferences;
  updateUserPreferences: (preferences: Partial<UserPreferences>) => void;

  // Categories
  wineCategories: WineCategory[];
  updateWineCategories: (categories: WineCategory[]) => void;

  // Search
  searchTerm: string;
  setSearchTerm: (term: string) => void;

  // Wines
  wines: Wine[] | null;
  isLoadingWines: boolean;
  refreshWines: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();

  // User preferences
  const [userPreferences, setUserPreferences] = useState<UserPreferences>(
    () => {
      // Intentar cargar preferencias del localStorage
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("userPreferences");
        if (saved) {
          try {
            return JSON.parse(saved);
          } catch (e) {
            console.error(
              "Error parsing userPreferences from localStorage:",
              e
            );
          }
        }
      }
      return defaultPreferences;
    }
  );

  // Wines state
  const [wines, setWines] = useState<Wine[] | null>(null);
  const [isLoadingWines, setIsLoadingWines] = useState(false);

  const refreshWines = async () => {
    if (!user) return;

    setIsLoadingWines(true);
    try {
      const userWines = await getUserWines(user.id);
      setWines(userWines);
    } catch (error) {
      console.error("Error fetching wines:", error);
    } finally {
      setIsLoadingWines(false);
    }
  };

  // Cargar vinos cuando el usuario está autenticado
  useEffect(() => {
    if (!user) return;

    // Solo cargar vinos si no los tenemos o si el usuario cambió
    if (!wines || wines.length === 0) {
      refreshWines();
    }
  }, [user?.id]); // Solo dependemos del ID del usuario, no del objeto completo

  const updateUserPreferences = (preferences: Partial<UserPreferences>) => {
    setUserPreferences((prev) => ({
      ...prev,
      ...preferences,
    }));
  };

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Categories - No se guardan en localStorage porque vendrán del backend
  const [wineCategories, setWineCategories] = useState<WineCategory[]>(
    Object.values(WINE_TYPES).map((type) => ({
      id: type.id,
      name: type.name,
      displayName: type.displayName,
      color: type.color,
      icon: type.icon,
      isDefault: true,
    }))
  );

  const updateWineCategories = (categories: WineCategory[]) => {
    setWineCategories(categories);
  };

  const value = {
    userPreferences,
    updateUserPreferences,
    wineCategories,
    updateWineCategories,
    searchTerm,
    setSearchTerm,
    wines,
    isLoadingWines,
    refreshWines,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
