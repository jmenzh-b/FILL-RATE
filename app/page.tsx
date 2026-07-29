"use client";

import Dashboard from "@/components/dashboard/Dashboard";
import UploadExcel from "@/components/upload/UploadExcel";

import { useDashboardStore } from "@/store/dashboardStore";

export default function Home() {
  const baseMaestra = useDashboardStore(
    (state) => state.baseMaestra
  );

  if (baseMaestra.length === 0) {
    return <UploadExcel />;
  }

  return <Dashboard />;
} 