import type { BaseMaestraRow } from "@/types/BaseMaestraRow";
import type { DashboardFilters } from "@/types/DashboardFilters";

export interface FilterOptions {
  paises: string[];
  departamentos: string[];
  tiendas: string[];
  categorias: string[];
  semanas: string[];
}

function unique(values: unknown[]) {
  return [
    ...new Set(
      values
        .filter(Boolean)
        .map((value) => String(value))
    ),
  ].sort();
}

export function getFilterOptions(
  rows: BaseMaestraRow[],
  filters: DashboardFilters
): FilterOptions {
  const paisRows =
    filters.pais === ""
      ? rows
      : rows.filter((r) => r["PAÍS"] === filters.pais);

  const departamentoRows =
    filters.departamento === ""
      ? paisRows
      : paisRows.filter(
          (r) => r["DEPARTAMENTO"] === filters.departamento
        );

  const tiendaRows =
    filters.tienda === ""
      ? departamentoRows
      : departamentoRows.filter(
          (r) => r["TIENDA"] === filters.tienda
        );

  const categoriaRows =
    filters.categoria === ""
      ? tiendaRows
      : tiendaRows.filter(
          (r) => r["CATEGORÍA"] === filters.categoria
        );

  return {
    paises: unique(rows.map((r) => r["PAÍS"])),

    departamentos: unique(
      paisRows.map((r) => r["DEPARTAMENTO"])
    ),

    tiendas: unique(
      departamentoRows.map((r) => r["TIENDA"])
    ),

    categorias: unique(
      tiendaRows.map((r) => r["CATEGORÍA"])
    ),

    semanas: unique(
      categoriaRows.map((r) => r["SEMANA"])
    ),
  };
}

export function filterRows(
  rows: BaseMaestraRow[],
  filters: DashboardFilters
): BaseMaestraRow[] {
  return rows.filter((row) => {
    if (
      filters.pais &&
      row["PAÍS"] !== filters.pais
    ) {
      return false;
    }

    if (
      filters.departamento &&
      row["DEPARTAMENTO"] !== filters.departamento
    ) {
      return false;
    }

    if (
      filters.tienda &&
      row["TIENDA"] !== filters.tienda
    ) {
      return false;
    }

    if (
      filters.categoria &&
      row["CATEGORÍA"] !== filters.categoria
    ) {
      return false;
    }

    if (
      filters.semana &&
      row["SEMANA"] !== filters.semana
    ) {
      return false;
    }

   if (filters.search) {
  const search = filters.search.toLowerCase();

  const text = Object.values(row)
    .map((value) => String(value ?? ""))
    .join(" ")
    .toLowerCase();

  if (!text.includes(search)) {
    return false;
  }
}
    return true;
  });
}