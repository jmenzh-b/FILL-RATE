import { create } from "zustand";

import type { BaseMaestraRow } from "@/types/BaseMaestraRow";
import type { MixRow } from "@/types/MixRow";
import type { MixConfigRow } from "@/types/MixConfigRow";

import type { DashboardSummary } from "@/types/DashboardSummary";
import type { DashboardFilters } from "@/types/DashboardFilters";

interface DashboardState {
  baseMaestra: BaseMaestraRow[];

  datosMezcla: MixRow[];

  mezclaConfig: MixConfigRow[];

  summary: DashboardSummary | null;

  filters: DashboardFilters;

  setBaseMaestra: (
    data: BaseMaestraRow[]
  ) => void;

  setDatoMezcla: (
    data: MixRow[]
  ) => void;

  setMezclaConfig: (
    data: MixConfigRow[]
  ) => void;

  setSummary: (
    summary: DashboardSummary
  ) => void;

  setFilters: (
    filters: Partial<DashboardFilters>
  ) => void;

  clearFilters: () => void;
}

const initialFilters: DashboardFilters = {
  pais: "",
  departamento: "",
  tienda: "",
  categoria: "",
  semana: "",
  search: "",
};

export const useDashboardStore = create<DashboardState>((set) => ({
  baseMaestra: [],

  datosMezcla: [],

  mezclaConfig: [],

  summary: null,

  filters: initialFilters,

  setBaseMaestra: (data) =>
    set({
      baseMaestra: data,
    }),

  setDatoMezcla: (data) =>
    set({
      datosMezcla: data,
    }),

  setMezclaConfig: (data) =>
    set({
      mezclaConfig: data,
    }),

  setSummary: (summary) =>
    set({
      summary,
    }),

  setFilters: (filters) =>
    set((state) => ({
      filters: {
        ...state.filters,
        ...filters,
      },
    })),

  clearFilters: () =>
    set({
      filters: {
        ...initialFilters,
      },
    }),
}));