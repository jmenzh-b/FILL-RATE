"use client";


import { useMemo } from "react";

import { useDashboardStore } from "@/store/dashboardStore";

import {
  getFilterOptions,
} from "@/lib/filterEngine";



export function useFilterOptions() {


  const baseMaestra = useDashboardStore(
    (state) => state.baseMaestra
  );


  const filters = useDashboardStore(
    (state) => state.filters
  );



  const options = useMemo(() => {


    if (!baseMaestra.length) {

      return {

        paises: [],
        departamentos: [],
        tiendas: [],
        categorias: [],
        semanas: [],

      };

    }



    return getFilterOptions(
      baseMaestra,
      filters
    );


  }, [
    baseMaestra,
    filters,
  ]);



  return options;

}