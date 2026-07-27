"use client";

import Dashboard from "@/components/dashboard/Dashboard";
import UploadExcel from "@/components/upload/UploadExcel";
import { useDashboardStore } from "@/store/dashboardStore";

export default function Home() {
  const summary = useDashboardStore((state) => state.summary);

  if (!summary) {
    return <UploadExcel />;
  }

  return <Dashboard />;
}