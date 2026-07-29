import type { BaseMaestraRow } from "@/types/BaseMaestraRow";
import type { MixRow } from "@/types/MixRow";
import type { MixConfigRow } from "@/types/MixConfigRow";

import * as XLSX from "xlsx";
import { EXCEL_SHEETS } from "./constants";

export async function readExcelFile(file: File) {
  const buffer = await file.arrayBuffer();

  const workbook = XLSX.read(buffer, {
    type: "array",
  });

  const sheetNames = workbook.SheetNames;

  console.log("Hojas encontradas en Excel:", sheetNames);

  const baseSheetName = EXCEL_SHEETS.BASE_MAESTRA.find(
    (name) => sheetNames.includes(name)
  );

  const mezclaSheetName = EXCEL_SHEETS.DATOS_MEZCLA.find(
    (name) => sheetNames.includes(name)
  );

  const mezclaConfigSheetName = EXCEL_SHEETS.MEZCLA.find(
    (name) => sheetNames.includes(name)
  );

  if (!baseSheetName) {
    throw new Error("No se encontró la hoja BASE_MAESTRA");
  }

  if (!mezclaSheetName) {
    throw new Error("No se encontró la hoja DATO_MEZCLA");
  }

  if (!mezclaConfigSheetName) {
    throw new Error("No se encontró la hoja MEZCLA");
  }

  const baseMaestra = XLSX.utils.sheet_to_json(
    workbook.Sheets[baseSheetName]
  ) as BaseMaestraRow[];

  const datosMezcla = XLSX.utils.sheet_to_json(
    workbook.Sheets[mezclaSheetName]
  ) as MixRow[];

  const mezclaConfig = XLSX.utils.sheet_to_json(
    workbook.Sheets[mezclaConfigSheetName]
  ) as MixConfigRow[];

  console.log("========= EXCEL CARGADO =========");
  console.log("Base Maestra:", baseMaestra.length);
  console.log("Dato Mezcla:", datosMezcla.length);
  console.log("Configuración Mezcla:", mezclaConfig.length);

  return {
    baseMaestra,
    datosMezcla,
    mezclaConfig,
    sheets: sheetNames,
  };
}