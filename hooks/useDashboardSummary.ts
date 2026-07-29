"use client";

import { useMemo } from "react";

import { useDashboardStore } from "@/store/dashboardStore";

import { calculateDashboard } from "@/lib/calculations";

import { useFilteredData } from "./useFilteredData";


export function useDashboardSummary() {


  const filteredData = useFilteredData();


  const datosMezcla = useDashboardStore(
    (state) => state.datosMezcla
  );



  const summary = useMemo(() => {


    if (!filteredData.length) {

      return null;

    }


    return calculateDashboard(
      filteredData
    );


  }, [
    filteredData,
  ]);



  return summary;

}