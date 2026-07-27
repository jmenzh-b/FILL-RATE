import { create } from "zustand";

import type { BaseMaestraRow } from "@/types/BaseMaestraRow";
import type { MixRow } from "@/types/MixRow";
import type { DashboardSummary } from "@/types/DashboardSummary";
import type { DashboardFilters } from "@/types/DashboardFilters";

interface DashboardState {
  // Datos
  baseMaestra: BaseMaestraRow[];
  datoMezcla: MixRow[];
  summary: DashboardSummary | null;

  // Filtros
  filters: DashboardFilters;

  // Setters de datos
  setBaseMaestra: (rows: BaseMaestraRow[]) => void;
  setDatoMezcla: (rows: MixRow[]) => void;
  setSummary: (summary: DashboardSummary) => void;

  // Filtros
  setWeek: (week: string | null) => void;
  setStore: (store: string | null) => void;
  setCategory: (category: string | null) => void;
  setSearch: (search: string) => void;

  resetFilters: () => void;

  clear: () => void;
}

const initialFilters: DashboardFilters = {
  week: null,
  store: null,
  category: null,
  search: "",
};

export const useDashboardStore = create<DashboardState>((set) => ({
  // Datos
  baseMaestra: [],
  datoMezcla: [],
  summary: null,

  // Filtros
  filters: initialFilters,

  // Setters
  setBaseMaestra: (rows) =>
    set({
      baseMaestra: rows,
    }),

  setDatoMezcla: (rows) =>
    set({
      datoMezcla: rows,
    }),

  setSummary: (summary) =>
    set({
      summary,
    }),

  // Filtros
  setWeek: (week) =>
    set((state) => ({
      filters: {
        ...state.filters,
        week,
      },
    })),

  setStore: (store) =>
    set((state) => ({
      filters: {
        ...state.filters,
        store,
      },
    })),

  setCategory: (category) =>
    set((state) => ({
      filters: {
        ...state.filters,
        category,
      },
    })),

  setSearch: (search) =>
    set((state) => ({
      filters: {
        ...state.filters,
        search,
      },
    })),

  resetFilters: () =>
    set({
      filters: initialFilters,
    }),

  clear: () =>
    set({
      baseMaestra: [],
      datoMezcla: [],
      summary: null,
      filters: initialFilters,
    }),
}));