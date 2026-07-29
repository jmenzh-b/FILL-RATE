"use client";

import { useMemo } from "react";

import { useDashboardStore } from "@/store/dashboardStore";
import { filterRows } from "@/lib/filterEngine";

import type { BaseMaestraRow } from "@/types/BaseMaestraRow";

export function useFilteredRows(): BaseMaestraRow[] {
  const rows = useDashboardStore(
    (state) => state.baseMaestra
  );

  const filters = useDashboardStore(
    (state) => state.filters
  );

  return useMemo(() => {
    return filterRows(rows, filters);
  }, [rows, filters]);
}