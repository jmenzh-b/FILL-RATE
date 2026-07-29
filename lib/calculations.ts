import type { BaseMaestraRow } from "@/types/BaseMaestraRow";
import type { DashboardSummary } from "@/types/DashboardSummary";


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
  row: Record<string, any>,
  aliases: string[]
) {
  const keys = Object.keys(row);

  return keys.find((key) => {
    const normalizedKey = normalize(key);

    return aliases.some(
      (alias) =>
        normalizedKey === normalize(alias)
    );
  });
}


export function calculateDashboard(
  baseMaestra: BaseMaestraRow[]
): DashboardSummary {

  if (!baseMaestra.length) {
    return {
      surtido: 0,
      entregado: 0,
      diferencia: 0,
      cumplimiento: 0,
      categorias: 0,
      tiendas: 0,
      registros: 0,
    };
  }


  const sample = baseMaestra[0];


  const surtidoCol = findColumn(sample, [
    "SURTIDO",
  ]);


  const entregaCol = findColumn(sample, [
    "ENTREGA",
    "ENTREGADO",
  ]);


  const categoriaCol = findColumn(sample, [
    "CATEGORÍA",
    "CATEGORIA",
  ]);


  const tiendaCol = findColumn(sample, [
    "TIENDA",
  ]);


  console.log({
    surtidoCol,
    entregaCol,
    categoriaCol,
    tiendaCol,
  });


  let surtido = 0;
  let entregado = 0;


  const categorias = new Set<string>();
  const tiendas = new Set<string>();


  for (const row of baseMaestra) {

    if (surtidoCol) {
      surtido += toNumber(row[surtidoCol]);
    }


    if (entregaCol) {
      entregado += toNumber(row[entregaCol]);
    }


    if (categoriaCol) {
      categorias.add(
        String(row[categoriaCol])
      );
    }


    if (tiendaCol) {
      tiendas.add(
        String(row[tiendaCol])
      );
    }

  }


  const diferencia = entregado - surtido;


  const cumplimiento =
    surtido === 0
      ? 0
      : (entregado / surtido) * 100;


  return {
    surtido,
    entregado,
    diferencia,
    cumplimiento,
    categorias: categorias.size,
    tiendas: tiendas.size,
    registros: baseMaestra.length,
  };

}