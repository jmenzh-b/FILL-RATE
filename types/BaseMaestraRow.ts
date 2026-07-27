export interface BaseMaestraRow {
  SEMANA: string;
  TIENDA: string;
  CATEGORÍA: string;

  SURTIDO: number;
  ENTREGA: number;

  [key: string]: unknown;
}