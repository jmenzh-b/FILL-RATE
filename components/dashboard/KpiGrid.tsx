"use client";

import KpiCard from "./KpiCard";

import { useDashboardStore } from "@/store/dashboardStore";

import {
  formatDifference,
  formatNumber,
  formatPercent,
} from "@/lib/formatters";

export default function KpiGrid() {
  const summary = useDashboardStore((state) => state.summary);

  if (!summary) return null;

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <KpiCard
        title="Surtido"
        subtitle="Planificado"
        value={formatNumber(summary.surtido)}
        color="#2563EB"
      />

      <KpiCard
        title="Entregado"
        subtitle="Real"
        value={formatNumber(summary.entregado)}
        color="#16A34A"
      />

      <KpiCard
        title="Diferencia"
        subtitle="Variación"
        value={formatDifference(summary.diferencia)}
        color="#F59E0B"
      />

      <KpiCard
        title="Cumplimiento"
        subtitle="Fill Rate"
        value={formatPercent(summary.cumplimiento)}
        color="#9333EA"
      />

    </div>
  );
}