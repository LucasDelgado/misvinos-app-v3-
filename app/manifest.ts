import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vinofy - Gestiona tu Colección de Vinos",
    short_name: "Vinofy",
    description:
      "Registra, organiza y gestiona tu colección personal de vinos con Vinofy",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#9333ea",
    orientation: "portrait-primary",
    scope: "/",
    lang: "es",
    categories: ["lifestyle", "food"],
    icons: [
      {
        src: "/logo-original.png",
        sizes: "72x72",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/logo-original.png",
        sizes: "96x96",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/logo-original.png",
        sizes: "128x128",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/logo-original.png",
        sizes: "144x144",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/logo-original.png",
        sizes: "152x152",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/logo-original.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/logo-original.png",
        sizes: "384x384",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/logo-original.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Agregar Vino",
        short_name: "Agregar",
        description: "Agregar un nuevo vino a tu colección",
        url: "/dashboard/add-wine",
        icons: [
          {
            src: "/logo-original.png",
            sizes: "192x192",
          },
        ],
      },
      {
        name: "Mi Colección",
        short_name: "Colección",
        description: "Ver todos tus vinos",
        url: "/dashboard",
        icons: [
          {
            src: "/logo-original.png",
            sizes: "192x192",
          },
        ],
      },
    ],
  };
}
