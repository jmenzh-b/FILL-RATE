export function formatNumber(value: number): string {
  return new Intl.NumberFormat("es-SV").format(value);
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}

export function formatDifference(value: number): string {
  const formatted = formatNumber(Math.abs(value));

  if (value > 0) return `+${formatted}`;
  if (value < 0) return `-${formatted}`;

  return "0";
}