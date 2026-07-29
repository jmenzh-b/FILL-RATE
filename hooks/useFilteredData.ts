"use client";

import { useMemo } from "react";

import { useDashboardStore } from "@/store/dashboardStore";

import { filterRows } from "@/lib/filterEngine";



export function useFilteredData() {


  const baseMaestra = useDashboardStore(
    (state) => state.baseMaestra
  );


  const filters = useDashboardStore(
    (state) => state.filters
  );



  const filteredData = useMemo(() => {


    if (!baseMaestra.length) {

      return [];

    }



    return filterRows(
      baseMaestra,
      filters
    );


  }, [
    baseMaestra,
    filters,
  ]);



  return filteredData;

}