"use client";

import {
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";

interface MixDifferenceProps {
  units: number;
  percent: number;
}

function formatNumber(value: number) {
  return value.toLocaleString("es-SV");
}

export default function MixDifference({
  units,
  percent,
}: MixDifferenceProps) {

  const positive = units > 0;
  const negative = units < 0;
  const neutral = units === 0;

  const color = neutral
    ? "text-zinc-300"
    : positive
      ? "text-emerald-400"
      : "text-red-400";

  return (

    <div
      className="
        rounded-2xl
        border
        border-zinc-800
        bg-zinc-900
        p-4
      "
    >

      <p className="text-xs uppercase tracking-wider text-zinc-500">
        Diferencia
      </p>

      <div className="mt-3 flex items-center justify-between">

        <div>

          <p className={`text-2xl font-bold ${color}`}>
            {positive ? "+" : ""}
            {formatNumber(units)}
          </p>

          <p className={`mt-1 text-sm ${color}`}>
            ({positive ? "+" : ""}
            {Math.round(percent)}%)
          </p>

        </div>

        <div className={color}>

          {positive && (
            <TrendingUp size={28} />
          )}

          {negative && (
            <TrendingDown size={28} />
          )}

          {neutral && (
            <Minus size={28} />
          )}

        </div>

      </div>

      <div className="mt-4">

        {positive && (
          <p className="text-sm text-emerald-400">
            Se recibió más de lo solicitado.
          </p>
        )}

        {negative && (
          <p className="text-sm text-red-400">
            Se recibió menos de lo solicitado.
          </p>
        )}

        {neutral && (
          <p className="text-sm text-zinc-400">
            Se recibió exactamente lo solicitado.
          </p>
        )}

      </div>

    </div>

  );

}