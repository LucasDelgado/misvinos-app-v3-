import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD") // separa los acentos de las letras
    .replace(/[\u0300-\u036f]/g, "") // remueve los acentos
    .replace(/ñ/g, "n") // reemplaza ñ
    .replace(/[^a-z0-9\s-]/g, "") // remueve caracteres especiales
    .trim()
    .replace(/\s+/g, "-"); // reemplaza espacios por guiones
}
