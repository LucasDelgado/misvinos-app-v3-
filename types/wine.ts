export interface Wine {
  id: number;
  user_id: string;
  name: string;
  grapes: string[];
  type: WineTypeKey;
  rating: string | number;
  description: string;
  image: string;
  date_added: string;
  region: string;
  vintage: string;
  price: string;
  winery: string;
  audio: string;
}

export interface AddWineFormData {
  user_id: string;
  name: string;
  grapes: string[];
  type: WineTypeKey;
  rating: string | number;
  description: string;
  image: string | File;
  date_added: string;
  region: string;
  vintage: string;
  price: string;
  winery: string;
  imageFile?: File;
  imagePreview?: string;
  audioFile?: File;
  audio?: string;
}

export type NewWine = Omit<Wine, "id">;

export const WINE_TYPES = {
  tinto: {
    id: "tinto",
    name: "Tintos",
    displayName: "Tintos",
    color: "#7B1E3A", // rojo profundo, similar al vino tinto
    icon: "🍷",
    grapes: [
      "Malbec",
      "Cabernet Sauvignon",
      "Merlot",
      "Pinot Noir",
      "Syrah",
      "Tempranillo",
      "Bonarda",
      "Cabernet Franc",
    ],
  },
  blanco: {
    id: "blanco",
    name: "Blancos",
    displayName: "Blancos",
    color: "#F5E295", // amarillo pálido, como un Chardonnay
    icon: "🥂",
    grapes: [
      "Chardonnay",
      "Sauvignon Blanc",
      "Torrontés",
      "Riesling",
      "Pinot Grigio",
      "Viognier",
      "Semillón",
    ],
  },
  rosado: {
    id: "rosado",
    name: "Rosados",
    displayName: "Rosados",
    color: "#F28CA3", // rosado tenue
    icon: "🌸",
    grapes: [
      "Garnacha",
      "Syrah",
      "Pinot Noir",
      "Tempranillo",
      "Zinfandel",
      "Cabernet Sauvignon",
    ],
  },
  espumoso: {
    id: "espumoso",
    name: "Espumosos",
    displayName: "Espumosos",
    color: "#D8F3DC", // verde pálido brillante, como una burbuja fresca
    icon: "🍾",
    grapes: [
      "Chardonnay",
      "Pinot Noir",
      "Pinot Meunier",
      "Glera",
      "Macabeo",
      "Parellada",
      "Xarel·lo",
    ],
  },
  dulce: {
    id: "dulce",
    name: "Dulces",
    displayName: "Dulces",
    color: "#FCD5CE", // color similar a vinos de postre dorados
    icon: "🍇",
    grapes: [
      "Moscatel",
      "Pedro Ximénez",
      "Riesling",
      "Gewürztraminer",
      "Semillón",
      "Chenin Blanc",
      "Zibibbo",
    ],
  },
} as const;

export const AVAILABLE_GRAPES = Object.values(WINE_TYPES).flatMap(
  (type) => type.grapes
);

export type WineType = keyof typeof WINE_TYPES;

export type GrapeVariety = (typeof AVAILABLE_GRAPES)[number];

export type WineTypeKey = keyof typeof WINE_TYPES;
