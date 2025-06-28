import * as XLSX from "xlsx";
import { Wine } from "@/types/wine";
import { WINE_TYPES } from "@/types/wine";

export const exportWinesToExcel = (
  wines: Wine[],
  fileName: string = "mis-vinos"
) => {
  if (!wines || wines.length === 0) {
    throw new Error("No hay vinos para exportar");
  }

  // Preparar los datos para Excel
  const excelData = wines.map((wine) => ({
    Nombre: wine.name,
    Bodega: wine.winery,
    Tipo: WINE_TYPES[wine.type]?.displayName || wine.type,
    Cepas: wine.grapes.join(", "),
    Región: wine.region,
    Añada: wine.vintage,
    Precio: wine.price,
    Calificación: wine.rating,
    Descripción: wine.description,
    "Fecha de Agregado": new Date(wine.date_added).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  }));

  // Crear el workbook y worksheet
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.json_to_sheet(excelData);

  // Ajustar el ancho de las columnas
  const columnWidths = [
    { wch: 25 }, // Nombre
    { wch: 20 }, // Bodega
    { wch: 15 }, // Tipo
    { wch: 30 }, // Cepas
    { wch: 20 }, // Región
    { wch: 10 }, // Añada
    { wch: 15 }, // Precio
    { wch: 10 }, // Calificación
    { wch: 40 }, // Descripción
    { wch: 20 }, // Fecha de Agregado
  ];
  worksheet["!cols"] = columnWidths;

  // Agregar el worksheet al workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, "Mis Vinos");

  // Generar el archivo y descargarlo
  const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  const data = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const url = window.URL.createObjectURL(data);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${fileName}-${new Date().toISOString().split("T")[0]}.xlsx`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};
