import type { BaseMaestraRow } from "@/types/BaseMaestraRow";
import type { MixRow } from "@/types/MixRow";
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


  if (!baseSheetName) {
    throw new Error(
      "No se encontró la hoja BASE_MAESTRA"
    );
  }


  if (!mezclaSheetName) {
    throw new Error(
      "No se encontró la hoja DATOS_MEZCLA"
    );
  }


  const baseMaestra = XLSX.utils.sheet_to_json(
    workbook.Sheets[baseSheetName]
  );


  const datosMezcla = XLSX.utils.sheet_to_json(
    workbook.Sheets[mezclaSheetName]
  );


  return {
    baseMaestra,
    datosMezcla,
    sheets: sheetNames,
  };
}
return {
  baseMaestra: baseMaestra as BaseMaestraRow[],
  datosMezcla: datosMezcla as MixRow[],
  sheets: sheetNames,
};