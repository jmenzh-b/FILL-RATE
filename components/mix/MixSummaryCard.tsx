"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";

export interface MixSummaryCardProps {
  categoria: string;
  surtido: number;
  entregado: number;
  diferencia: number;
  cumplimiento: number;
  porcentajeDiferencia: number;
}

function formatNumber(value: number) {
  return value.toLocaleString("es-SV");
}

function formatPercent(value: number) {
  return `${Math.round(value)}%`;
}

export default function MixSummaryCard({
  categoria,
  surtido,
  entregado,
  diferencia,
  cumplimiento,
  porcentajeDiferencia,
}: MixSummaryCardProps) {

  const positive = diferencia >= 0;

  return (
    <div
      className="
        rounded-3xl
        border
        border-zinc-800
        bg-zinc-950
        p-6
        shadow-lg
        transition-all
        duration-300
        hover:border-cyan-500/40
      "
    >

      {/* Encabezado */}

      <div className="flex items-center justify-between">

        <div>

          <h3 className="text-xl font-bold text-white">
            {categoria}
          </h3>

          <p className="mt-1 text-sm text-zinc-500">
            Resumen de mezcla
          </p>

        </div>

        <div className="text-right">

          <p className="text-xs uppercase tracking-wider text-zinc-500">
            Cumplimiento
          </p>

          <p className="text-3xl font-bold text-cyan-400">
            {formatPercent(cumplimiento)}
          </p>

        </div>

      </div>

      {/* KPIs */}

      <div className="mt-8 grid grid-cols-3 gap-4">

        <div>

          <p className="text-xs uppercase text-zinc-500">
            Solicitado
          </p>

          <p className="mt-2 text-xl font-semibold text-white">
            {formatNumber(surtido)}
          </p>

        </div>

        <div>

          <p className="text-xs uppercase text-zinc-500">
            Recibido
          </p>

          <p className="mt-2 text-xl font-semibold text-white">
            {formatNumber(entregado)}
          </p>

        </div>

        <div>

          <p className="text-xs uppercase text-zinc-500">
            Diferencia
          </p>

          <p
            className={`mt-2 text-xl font-bold ${
              positive
                ? "text-emerald-400"
                : "text-red-400"
            }`}
          >
            {positive ? "+" : ""}
            {formatNumber(diferencia)}
          </p>

        </div>

      </div>

      {/* Barra */}

      <div className="mt-8">

        <div className="mb-2 flex items-center justify-between">

          <span className="text-sm text-zinc-400">
            Cumplimiento
          </span>

          <span className="font-semibold text-white">
            {formatPercent(cumplimiento)}
          </span>

        </div>

        <div className="h-3 overflow-hidden rounded-full bg-zinc-800">

          <div
            className="h-full rounded-full bg-cyan-400 transition-all duration-500"
            style={{
              width: `${Math.min(cumplimiento, 100)}%`,
            }}
          />

        </div>

      </div>

      {/* Diferencia */}

      <div
        className="
          mt-6
          rounded-2xl
          border
          border-zinc-800
          bg-zinc-900
          p-4
        "
      >

        <div className="flex items-center justify-between">

          <span className="text-sm text-zinc-400">
            Variación de mezcla
          </span>

          <div
            className={`flex items-center gap-2 font-semibold ${
              positive
                ? "text-emerald-400"
                : "text-red-400"
            }`}
          >

            {positive
              ? <TrendingUp size={18} />
              : diferencia === 0
                ? <Minus size={18} />
                : <TrendingDown size={18} />
            }

            {positive ? "+" : ""}
            {formatPercent(porcentajeDiferencia)}

          </div>

        </div>

      </div>

    </div>
  );
}