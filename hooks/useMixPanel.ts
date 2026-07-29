"use client";

import { useMemo } from "react";

import { useDashboardStore } from "@/store/dashboardStore";

import { calculateMix } from "@/lib/mixCalculations";


export function useMixPanel() {


  const datosMezcla =
    useDashboardStore(
      (state) => state.datosMezcla
    );


  const mezclaConfig =
    useDashboardStore(
      (state) => state.mezclaConfig
    );



  const mixData = useMemo(
    () =>
      calculateMix(
        datosMezcla,
        mezclaConfig
      ),

    [
      datosMezcla,
      mezclaConfig
    ]

  );



  return mixData;

}