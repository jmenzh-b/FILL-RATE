"use client";

interface MixProgressProps {
  value: number;
  label?: string;
}

function getBarColor(value: number) {
  if (value >= 100) return "bg-emerald-400";
  if (value >= 95) return "bg-cyan-400";
  if (value >= 90) return "bg-amber-400";
  return "bg-red-400";
}

export default function MixProgress({
  value,
  label = "Cumplimiento",
}: MixProgressProps) {
  const percentage = Math.max(0, Math.min(value, 100));

  return (
    <div className="mt-6">

      <div className="mb-2 flex items-center justify-between">

        <span className="text-sm text-zinc-400">
          {label}
        </span>

        <span className="font-semibold text-white">
          {Math.round(value)}%
        </span>

      </div>

      <div className="h-3 overflow-hidden rounded-full bg-zinc-800">

        <div
          className={`${getBarColor(value)} h-full rounded-full transition-all duration-500`}
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

    </div>
  );
}