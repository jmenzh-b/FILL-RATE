"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface KpiCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon?: ReactNode;
  color?: string;
}

export default function KpiCard({
  title,
  value,
  subtitle,
  icon,
  color = "#2563EB",
}: KpiCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
      }}
      whileHover={{
        y: -4,
      }}
      className="
      group
      relative
      overflow-hidden
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-900/70
      backdrop-blur-xl
      p-6
      shadow-xl
      transition-all
      duration-300
      hover:border-zinc-700
      hover:shadow-2xl
    "
    >
      <div
        className="absolute left-0 top-0 h-1 w-full"
        style={{
          background: color,
        }}
      />

      <div className="flex items-start justify-between">
        <div>

          <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
            {title}
          </p>

          <h2 className="mt-5 text-4xl font-bold text-white">
            {value}
          </h2>

          {subtitle && (
            <p className="mt-2 text-sm text-zinc-400">
              {subtitle}
            </p>
          )}

        </div>

        {icon && (
          <div
            className="rounded-2xl p-3"
            style={{
              backgroundColor: `${color}20`,
              color,
            }}
          >
            {icon}
          </div>
        )}
      </div>

      <div
        className="absolute bottom-0 right-0 h-24 w-24 rounded-full blur-3xl opacity-20"
        style={{
          background: color,
        }}
      />
    </motion.div>
  );
}