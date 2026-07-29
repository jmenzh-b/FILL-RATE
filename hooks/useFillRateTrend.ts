"use client";

import { useMemo } from "react";

import { useFilteredRows } from "./useFilteredRows";

import type { BaseMaestraRow } from "@/types/BaseMaestraRow";

interface TrendPoint {
  semana: string;
  fillRate: number;
}

function toNumber(value: unknown): number {
  if (value === null || value === undefined || value === "") {
    return 0;
  }

  if (typeof value === "number") {
    return value;
  }

  return (
    Number(
      String(value)
        .replace(/,/g, "")
        .replace("%", "")
        .trim()
    ) || 0
  );
}

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toUpperCase();
}

function findColumn(
  row: Record<string, unknown>,
  aliases: string[]
) {
  const keys = Object.keys(row);

  return keys.find((key) => {
    const normalizedKey = normalize(key);

    return aliases.some(
      (alias) => normalizedKey === normalize(alias)
    );
  });
}

export function useFillRateTrend(): TrendPoint[] {
  const rows = useFilteredRows();

  return useMemo(() => {
    if (!rows.length) {
      return [];
    }

    const sample = rows[0] as BaseMaestraRow;

    const semanaCol = findColumn(sample, [
      "SEMANA",
    ]);

    const surtidoCol = findColumn(sample, [
      "SURTIDO",
    ]);

    const entregadoCol = findColumn(sample, [
      "ENTREGA",
      "ENTREGADO",
    ]);

    if (
      !semanaCol ||
      !surtidoCol ||
      !entregadoCol
    ) {
      return [];
    }

    const grouped = new Map<
      string,
      {
        surtido: number;
        entregado: number;
      }
    >();

    rows.forEach((row: BaseMaestraRow) => {
      const semana = String(row[semanaCol]);

      const current =
        grouped.get(semana) ?? {
          surtido: 0,
          entregado: 0,
        };

      current.surtido += toNumber(
        row[surtidoCol]
      );

      current.entregado += toNumber(
        row[entregadoCol]
      );

      grouped.set(
        semana,
        current
      );
    });

    return [...grouped.entries()]
      .sort((a, b) =>
        a[0].localeCompare(
          b[0],
          undefined,
          {
            numeric: true,
          }
        )
      )
      .map(([semana, values]) => ({
        semana,
        fillRate:
          values.surtido === 0
            ? 0
            : Number(
                (
                  (values.entregado /
                    values.surtido) *
                  100
                ).toFixed(2)
              ),
      }));
  }, [rows]);
}